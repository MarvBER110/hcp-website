/* "Zurück zur Seite" im Funnel: führt auf die Seite zurück, von der aus der
   Funnel zuerst geöffnet wurde (z. B. Über uns → Mandat anfragen → zurück zu
   Über uns). Die Herkunft wird pro Tab in sessionStorage gemerkt, damit sie
   auch einen Sprachwechsel DE/EN innerhalb des Funnels übersteht. Ohne
   bekannte Herkunft (Direktaufruf, Lesezeichen) bleibt das href aus dem HTML
   als Fallback stehen. */
(function () {
  var KEY = 'hcp_funnel_origin_v1';
  var FUNNELS = /(lead-funnel|kandidaten-funnel|company-funnel|candidate-funnel)\.html$/;
  var link = document.querySelector('.funnel-back');
  if (!link) return;

  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  var ref = document.referrer;
  if (ref) {
    try {
      var u = new URL(ref);
      if (u.origin === location.origin && !FUNNELS.test(u.pathname)) {
        store(KEY, u.pathname + u.search + u.hash);
      }
    } catch (e) {}
  }

  var origin = load(KEY);
  if (origin) link.setAttribute('href', origin);
})();
