/* ============================================================================
   Absenden der beiden Funnels an Supabase.

   Spiegelt bewusst die erprobte Logik aus job-detail.js und kontakt-form.js:
   Dateien zuerst in den Storage-Bucket, danach eine Zeile in die Tabelle.
   Es werden ausschliesslich Spalten geschrieben, die dort nachweislich
   schon benutzt werden — keine neuen Felder, keine Migration noetig.

     Kandidaten-Funnel  -> Tabelle "bewerbungen"      (stelle_id = null, also
                                                       im Admin unter
                                                       "Initiativbewerbungen")
     Unternehmens-Funnel -> Tabelle "kontaktanfragen"  (art_der_anfrage =
                                                       "Anfrage als Unternehmen")

   Die Antworten aus den Funnel-Schritten passen in keine eigene Spalte und
   werden deshalb als lesbares Protokoll in "nachricht" abgelegt.

   Zusaetzlich geht jede Anfrage per E-Mail an das Holmes-Postfach, ueber
   die eigene Edge Function "funnel-mail" (siehe MAIL_ENDPOINT). Supabase und Mail laufen unabhaengig: Das
   Absenden gilt als erfolgreich, sobald mindestens einer der beiden Wege
   geklappt hat, damit keine Anfrage verloren geht.
   ========================================================================== */
window.hcpFunnelSubmit = (function () {
  "use strict";

  /* ── E-Mail-Benachrichtigung ────────────────────────────────────────────
     Bewusst KEIN Formular-Fremdanbieter: eigene Supabase Edge Function
     (supabase/functions/funnel-mail) verschickt ueber Gmail-SMTP. Der
     Empfaenger ist dort serverseitig fest hinterlegt. */
  var MAIL_ENDPOINT = window.HCP_SUPABASE ? window.HCP_SUPABASE.url + "/functions/v1/funnel-mail" : "";
  var IS_EN = /\/en\//.test(location.pathname);

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { reject(new Error("Zeitueberschreitung")); }, ms);
      promise.then(function (v) { clearTimeout(t); resolve(v); },
                   function (e) { clearTimeout(t); reject(e); });
    });
  }

  function berlinTime() {
    try {
      return new Date().toLocaleString("de-DE", {
        timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit",
        year: "numeric", hour: "2-digit", minute: "2-digit"
      }) + " Uhr";
    } catch (e) { return new Date().toISOString(); }
  }

  /* Baut die Mail: feste Reihenfolge, Abschnitte als Praefix im Feldnamen,
     damit die Tabelle in der Mail von oben nach unten lesbar ist. */
  function sendMail(subject, rows, replyTo) {
    if (!MAIL_ENDPOINT) return Promise.reject(new Error("Kein Mail-Endpunkt konfiguriert"));
    var body = { subject: subject, fields: {} };
    if (replyTo) body.replyto = replyTo;
    rows.forEach(function (r) {
      if (r && r[1] !== undefined && r[1] !== null && String(r[1]).trim() !== "") body.fields[r[0]] = String(r[1]);
    });
    /* keepalive: Die Anfrage laeuft weiter, auch wenn der Tab geschlossen
       wird. */
    return withTimeout(fetch(MAIL_ENDPOINT, {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        "apikey": window.HCP_SUPABASE.anonKey,
        "Authorization": "Bearer " + window.HCP_SUPABASE.anonKey
      },
      body: JSON.stringify(body)
    }), 120000).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || String(data.success) === "false") {
          throw new Error("Mailversand fehlgeschlagen: " + (data.message || res.status));
        }
        return true;
      });
    });
  }

  /* Supabase-Weg und Mail-Weg zusammenfuehren: Erfolg, wenn einer klappt. */
  function settle(dbPromise, mailFactory) {
    var db = withTimeout(dbPromise, 20000).then(
      function () { return { ok: true }; },
      function (e) { console.warn("Supabase nicht erreichbar:", e); return { ok: false, err: e }; });
    return db.then(function (dbRes) {
      /* Ist die Anfrage in Supabase gespeichert, muss niemand auf die
         (langsame) Mail warten: sie wird im Hintergrund verschickt. */
      if (dbRes.ok) {
        mailFactory(true).catch(function (e) { console.warn(e); });
        return { db: true, mail: true };
      }
      return mailFactory(dbRes.ok).then(
        function () { return { db: dbRes.ok, mail: true }; },
        function (e) { console.warn(e); return { db: dbRes.ok, mail: false, err: e }; });
    }).then(function (r) {
      if (!r.db && !r.mail) throw (r.err || new Error("Absenden fehlgeschlagen"));
      return true;
    });
  }

  function client() {
    return window.hcpSupabase ? window.hcpSupabase() : null;
  }

  /* ── Datei-Upload (identisch zu kontakt-form.js) ────────────────────────── */
  function sanitizeName(name) {
    return String(name || "datei")
      .normalize("NFKD")
      .replace(/[^\w.\-]+/g, "_")
      .replace(/_+/g, "_")
      .slice(-80);
  }

  var counter = 0;
  function uploadFile(sb, file) {
    counter += 1;
    var stamp = new Date().toISOString().replace(/[:.]/g, "-");
    var path = stamp + "-" + counter + "-" + sanitizeName(file.name);
    return sb.storage
      .from(window.HCP_SUPABASE.bucket)
      .upload(path, file, { upsert: false, contentType: file.type || undefined })
      .then(function (res) {
        if (res.error) throw res.error;
        return (res.data && res.data.path) || path;
      });
  }

  function filesOf(input) {
    return input && input.files ? Array.prototype.slice.call(input.files) : [];
  }

  /* ── Antworten der Schritte einsammeln ──────────────────────────────────
     Bewusst generisch ueber die Schritte statt ueber feste Feld-IDs: so
     bleibt das Protokoll vollstaendig, auch wenn spaeter Fragen dazukommen
     oder umformuliert werden. Felder, die eine eigene Spalte haben
     (Name, Mail, Telefon, Firma), werden ausgelassen. */
  function clean(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function collectAnswers(skipIds) {
    var skip = {};
    (skipIds || []).forEach(function (id) { skip[id] = true; });

    var lines = [];
    document.querySelectorAll(".funnel-step").forEach(function (step) {
      var n = Number(step.getAttribute("data-step"));
      if (!n) return;                                  /* Schritt 0 = Intro */

      var head = step.querySelector("h2, h1");
      var question = head ? clean(head) : "Schritt " + n;
      var parts = [];

      var opt = step.querySelector(".funnel-option.is-selected");
      if (opt) parts.push(clean(opt));

      step.querySelectorAll("[data-chipgroup] .funnel-chip.is-selected")
        .forEach(function (chip) { parts.push(clean(chip)); });

      step.querySelectorAll("input, textarea").forEach(function (el) {
        if (skip[el.id]) return;
        if (el.type === "file" || el.type === "checkbox" || el.type === "radio") return;
        var v = (el.value || "").trim();
        if (v) parts.push(v);
      });

      if (parts.length) lines.push(question + ": " + parts.join(" | "));
    });
    return lines.join("\n");
  }

  /* Wie collectAnswers, aber als Liste [Frage, Antwort] fuer die Mail.
     Schritte mit mehreren beschrifteten Feldern werden pro Feld aufgefuehrt. */
  function collectRows(skipIds) {
    var skip = {};
    (skipIds || []).forEach(function (id) { skip[id] = true; });
    var rows = [];
    document.querySelectorAll(".funnel-step").forEach(function (step) {
      var n = Number(step.getAttribute("data-step"));
      if (!n) return;
      var head = step.querySelector("h2, h1");
      var question = head ? clean(head) : "Schritt " + n;
      var parts = [];

      var opt = step.querySelector(".funnel-option.is-selected");
      if (opt) {
        var t = opt.querySelector(".funnel-option__title");
        parts.push(clean(t || opt));
      }
      var labelled = [];
      /* Chip-Gruppen mit eigenem Feld-Label (z. B. "Bevorzugte Erreichbarkeit")
         bekommen eine eigene Zeile, sonst zaehlen sie zur Schrittfrage. */
      step.querySelectorAll("[data-chipgroup]").forEach(function (group) {
        var picked = Array.prototype.map.call(
          group.querySelectorAll(".funnel-chip.is-selected"), clean);
        if (!picked.length) return;
        if (group.closest(".funnel-field") && group.getAttribute("aria-label")) {
          labelled.push([group.getAttribute("aria-label"), picked.join(", ")]);
        } else {
          parts.push.apply(parts, picked);
        }
      });

      step.querySelectorAll("input, textarea").forEach(function (el) {
        if (skip[el.id]) return;
        if (el.type === "file" || el.type === "checkbox" || el.type === "radio") return;
        var v = (el.value || "").trim();
        if (!v) return;
        var lab = el.id ? step.querySelector('label[for="' + el.id + '"]') : null;
        var labText = lab ? clean(lab).replace(/\s*\((optional)\)\s*/i, "").replace(/\s*\*\s*$/, "") : "";
        if (labText && !opt) labelled.push([labText, v]);
        else parts.push(v);
      });

      if (parts.length) rows.push([question, parts.join(" · ")]);
      labelled.forEach(function (l) { rows.push([l[0], l[1]]); });
    });
    return rows;
  }

  function section(title, rows) {
    return rows.map(function (r) { return [title + " / " + r[0], r[1]]; });
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  /* ── Kandidaten-Funnel ──────────────────────────────────────────────────── */
  function submitKandidat() {
    var cvFile = filesOf(document.getElementById("f-cv"))[0] || null;
    var extraFiles = filesOf(document.getElementById("f-zeugnisse"));
    var name = (val("f-vorname") + " " + val("f-nachname")).trim();

    return settle(saveKandidat(), function (dbOk) {
      var fileNames = [];
      if (cvFile) fileNames.push("Lebenslauf: " + cvFile.name);
      extraFiles.forEach(function (f) { fileNames.push("Weitere Datei: " + f.name); });
      var filesInfo = fileNames.length
        ? fileNames.join(" · ") + (dbOk
            ? " – abrufbar im Admin-Bereich unter Initiativbewerbungen"
            : " – ACHTUNG: Upload nicht gespeichert, bitte beim Kandidaten anfordern")
        : "Keine Unterlagen hochgeladen";

      var rows = []
        .concat(section("Kontakt", [
          ["Name", name],
          ["E-Mail", val("f-mail")],
          ["Telefon", val("f-tel")]
        ]))
        .concat(section("Angaben", collectRows(["f-vorname", "f-nachname", "f-mail", "f-tel"])))
        .concat(section("Unterlagen", [["Dateien", filesInfo]]))
        .concat(section("Info", [
          ["Eingang", berlinTime()],
          ["Formular", IS_EN ? "Kandidaten-Funnel (englische Seite)" : "Kandidaten-Funnel"],
          ["Datenschutz-Einwilligung", "erteilt"]
        ]));
      return sendMail("Neue Kandidatenanfrage: " + (name || val("f-mail")), rows, val("f-mail"));
    });
  }

  function saveKandidat() {
    var sb = client();
    if (!sb) return Promise.reject(new Error("Supabase-Client nicht verfuegbar."));

    var cv = filesOf(document.getElementById("f-cv"))[0] || null;
    var extra = filesOf(document.getElementById("f-zeugnisse"));

    var cvStep = cv ? uploadFile(sb, cv) : Promise.resolve(null);

    return cvStep
      .then(function (cvPath) {
        return Promise.all(extra.map(function (f) { return uploadFile(sb, f); }))
          .then(function (extraPaths) {
            return { cvPath: cvPath, extraPaths: extraPaths };
          });
      })
      .then(function (paths) {
        var row = {
          vorname: val("f-vorname") || null,
          nachname: val("f-nachname") || null,
          email: val("f-mail"),
          telefon_privat: val("f-tel") || null,
          nachricht: collectAnswers(["f-vorname", "f-nachname", "f-mail", "f-tel"]) || null,
          einwilligung: true,
          lebenslauf_pfad: paths.cvPath,
          zusatz_dateien: paths.extraPaths,
          stelle_id: null,
          stelle_titel: "Initiativbewerbung"
        };
        return sb.from("bewerbungen").insert(row);
      })
      .then(function (res) {
        if (res.error) throw res.error;
        return true;
      });
  }

  /* ── Unternehmens-Funnel ────────────────────────────────────────────────── */
  function submitUnternehmen() {
    return settle(saveUnternehmen(), function () {
      var rows = []
        .concat(section("Kontakt", [
          ["Firma", val("f-firma")],
          ["E-Mail", val("f-mail")],
          ["Telefon", val("f-tel")]
        ]))
        .concat(section("Angaben", collectRows(["f-firma", "f-mail", "f-tel"])))
        .concat(section("Info", [
          ["Eingang", berlinTime()],
          ["Formular", IS_EN ? "Unternehmens-Funnel (englische Seite)" : "Unternehmens-Funnel"],
          ["Datenschutz-Einwilligung", "erteilt"]
        ]));
      return sendMail("Neue Unternehmensanfrage: " + (val("f-firma") || val("f-mail")), rows, val("f-mail"));
    });
  }

  function saveUnternehmen() {
    var sb = client();
    if (!sb) return Promise.reject(new Error("Supabase-Client nicht verfuegbar."));

    var row = {
      vorname: null,
      nachname: null,
      firma: val("f-firma") || null,
      email: val("f-mail"),
      telefon: val("f-tel"),
      art_der_anfrage: "Anfrage als Unternehmen",
      nachricht: collectAnswers(["f-firma", "f-mail", "f-tel"]) || null,
      dateien: [],
      einwilligung: true,
      quelle: "lead-funnel"
    };

    return sb.from("kontaktanfragen").insert(row).then(function (res) {
      if (res.error) throw res.error;
      return true;
    });
  }

  return { kandidat: submitKandidat, unternehmen: submitUnternehmen };
})();
