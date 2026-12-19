/* ============================================================
   Holmes Personality Test — text modules for the results report (EN)

   English counterpart of bericht-inhalte.js. Single source for all
   personalised English texts. Loaded by both the English results
   page (en/personality-test-results.html) and the English print
   template (en/personality-test-report.html), so the two never
   drift apart.

   Same structure, keys and global (HCP_INHALTE) as the German file,
   so it works as a drop-in replacement. Only text values differ.

   Structure:
     DIM_LABEL      display name of the four areas
     FACET_CONTENT  16 facets x high/low
     DIM_CONTENT    4 areas x high/low
     ARCHETYPES     8 archetypes
     PANEL_CONTENT  recommendations, 4 areas x high/low

   Grammar note: the "good"/"bad" fragments are prefixed on the pages
   with "On good days" / "On challenging days", so they start with
   a lowercase "you ...". "goals" are noun phrases ("your ...").
   ============================================================ */
(function(global){
  "use strict";

  var DIM_LABEL = { impact: "Impact", clarity: "Clarity", connection: "Connection", vision: "Vision" };

  var FACET_CONTENT = {
    drive: {
      high: { good: "you stick with a goal even when the road takes longer than planned, and you motivate the people around you to keep going.", bad: "you sometimes hold on to a plan even though new information has long been pointing to a change of course.", goals: ["your staying power on multi-year projects", "your ability to keep others on board", "your sense of the bigger picture"] },
      low: { good: "you adjust your goals flexibly to new circumstances and let go of cherished plans when the situation changes.", bad: "you sometimes switch goals before you have really made the most of the original one.", goals: ["your openness to new paths", "your quick adjustment to changing circumstances", "your sense of when holding on is no longer worth it"] }
    },
    initiative: {
      high: { good: "you take the first step without waiting to be asked and actively move topics forward.", bad: "you sometimes take on more than actually falls within your area of responsibility.", goals: ["your sense of when action is needed early on", "your willingness to get going without being asked", "your courage to take on new tasks"] },
      low: { good: "you deliberately wait until it is clear who is responsible for what, and then step in exactly where you are needed.", bad: "you sometimes leave the first move to others for too long, even when you could get things started well yourself.", goals: ["your restraint before rushing in", "your sense of the right moment to get involved", "your clarity about who is responsible for what"] }
    },
    ownership: {
      high: { good: "you stand by results even when they don't turn out as planned, and you reliably finish the tasks you have committed to.", bad: "you sometimes find it hard to truly hand tasks over, even when others could take them on.", goals: ["your reliability with tasks you have committed to", "your willingness to take on uncomfortable tasks too", "your readiness to decide rather than pass responsibility on"] },
      low: { good: "you deliberately hand tasks to the person best placed to do them instead of taking everything on yourself.", bad: "you sometimes pass responsibility on, even though you would be the right person to handle it.", goals: ["your ability to distribute tasks sensibly", "your trust in other people's abilities", "your sense of when delegating is the better choice"] }
    },
    resilience: {
      high: { good: "you keep a clear head even under time pressure, and criticism rarely throws you off balance.", bad: "you rarely let it show when something is really weighing on you.", goals: ["your calm in tense situations", "your quick return to your own rhythm after setbacks", "the sense of security you give others"] },
      low: { good: "you notice pressure early and say openly when something is becoming too much — which makes it easier for others to support you.", bad: "you sometimes let criticism or pressure throw you off more than the situation calls for.", goals: ["your openness when something is weighing on you", "your fine sense for moods and signs of stress", "your honesty about your own limits"] }
    },
    focus: {
      high: { good: "you spot connections that others miss at first, and you break complex problems down into clear steps.", bad: "you sometimes get lost in the details before a decision is made.", goals: ["your eye for hidden connections", "your ability to break down complex problems", "your habit of critically questioning assumptions"] },
      low: { good: "you often make decisions quickly and intuitively, without getting lost in the details.", bad: "you sometimes overlook important connections because there is no time for a thorough analysis.", goals: ["your quick grasp of things", "your feel for pragmatic solutions", "your ability to act even without complete information"] }
    },
    insight: {
      high: { good: "you deliberately take time to learn from experience and honestly question your own decisions as well.", bad: "you sometimes take longer to get going because you are still thinking things through.", goals: ["your willingness to learn from experience", "your honest look at your own decisions", "the calm you bring to hectic situations"] },
      low: { good: "you react quickly and in the moment, without dwelling on past decisions.", bad: "you rarely take the time to consciously draw lessons from completed projects.", goals: ["your speed of action", "your ability to decide in the moment", "your easy-going way of putting finished things behind you"] }
    },
    structure: {
      high: { good: "you bring order to confusing situations without seeming rigid, and you create systems that others can easily follow.", bad: "you take longer to choose between several good approaches.", goals: ["your ability to create order", "your knack for switching between a fixed plan and adapting it", "your overview when several topics run in parallel"] },
      low: { good: "you adapt your approach spontaneously to each situation instead of rigidly sticking to a fixed routine.", bad: "you sometimes lack a clear point of reference when tasks are very open-ended.", goals: ["your adaptability to new situations", "your openness to unconventional approaches", "your relaxed way of handling the unexpected"] }
    },
    precision: {
      high: { good: "you examine important decisions thoroughly and spot risks that a faster approach would miss.", bad: "you sometimes check simple decisions more than necessary.", goals: ["your thorough review of important decisions", "your sense for overlooked risks", "your steadiness in the face of time pressure"] },
      low: { good: "you make decisions swiftly and keep the process moving as a result.", bad: "you sometimes overlook details in important decisions because there is no thorough review.", goals: ["your ability to decide quickly", "your courage to act despite uncertainty", "your sense of when long deliberation isn't needed"] }
    },
    connect: {
      high: { good: "you approach new colleagues openly and quickly find a way to connect with very different people.", bad: "you sometimes hold back in very large groups.", goals: ["your open approach to different people", "your strong professional network", "your ability to bring people together"] },
      low: { good: "you build deeper, more reliable relationships with fewer people instead of networking broadly.", bad: "you find it hard to make the first move in large groups of people you don't know.", goals: ["the depth of your existing relationships", "your careful choice of whom you exchange ideas with", "your calm in group situations"] }
    },
    empathy: {
      high: { good: "you quickly sense how a situation feels for others, and people feel understood by you.", bad: "you sometimes take too much of other people's worries home with you.", goals: ["your sense for unspoken tensions", "your understanding of different points of view", "the trust others place in you"] },
      low: { good: "you make clear, fact-based decisions without letting emotions steer you.", bad: "you sometimes overlook how a decision lands with others.", goals: ["your objective, clear decision-making", "your ability to keep emotions out of difficult topics", "your consistency with unpleasant decisions"] }
    },
    teamwork: {
      high: { good: "you bring different viewpoints in the team together and readily share your knowledge with others.", bad: "you sometimes find it hard to involve others in very independent tasks.", goals: ["your ability to find shared solutions", "your willingness to share knowledge", "your support beyond your own tasks"] },
      low: { good: "you work on solutions with focus and ownership, without depending on constant coordination.", bad: "you sometimes involve others too late, when their perspective would have helped.", goals: ["your sense of ownership for your tasks", "your ability to work alone with focus", "your decisiveness without lengthy coordination rounds"] }
    },
    voice: {
      high: { good: "you stand up for your opinion even when it differs from the majority, and you get your point across clearly.", bad: "you sometimes hold back more in very formal settings.", goals: ["your clear, self-assured communication", "your courage to raise important points early", "the clarity others appreciate in you"] },
      low: { good: "you listen a lot in discussions before speaking up, and you often strike just the right tone as a result.", bad: "you sometimes keep your opinion to yourself, even though a clear word would have helped.", goals: ["your attentive listening", "your careful, well-considered choice of words", "your sense of the right moment to contribute"] }
    },
    curiosity: {
      high: { good: "you are open to unfamiliar solutions and contribute ideas that nobody else in the team would come up with.", bad: "you sometimes jump to the next idea before the previous one has been thought through.", goals: ["your openness to unfamiliar solutions", "your ability to combine the new with the proven", "the fresh food for thought you give your team"] },
      low: { good: "you rely on approaches that have already proven themselves instead of experimenting anew every time.", bad: "you sometimes dismiss unfamiliar suggestions too quickly without really examining them.", goals: ["your reliance on proven solutions", "your consistency with familiar methods", "your critical review of new ideas"] }
    },
    growth: {
      high: { good: "you acquire new knowledge beyond your core area too and treat feedback as an opportunity to learn.", bad: "you sometimes spend time on new things when that time is actually needed for the task at hand.", goals: ["your willingness to learn from projects", "the way you take feedback seriously", "your development beyond your own remit"] },
      low: { good: "you rely on what has already proven itself in practice instead of constantly trying out new things.", bad: "you rarely invest time in learning outside your immediate area of work.", goals: ["your solid practical knowledge", "your reliability with familiar tasks", "your efficiency through proven routines"] }
    },
    adaptability: {
      high: { good: "you adapt quickly to new situations and see change as an opportunity rather than a disruption.", bad: "you sometimes let go of proven processes too quickly, even when they would still work.", goals: ["your quick adjustment to new conditions", "your openness to change", "your courage to try new things"] },
      low: { good: "you give change processes the stability they need and implement new ideas thoroughly and thoughtfully.", bad: "you often need a little longer to reorient yourself when plans change suddenly.", goals: ["your stability in times of change", "your thorough implementation of change", "your critical eye on new approaches"] }
    },
    composure: {
      high: { good: "you handle uncertainty well and make sound decisions even with incomplete information.", bad: "you sometimes don't wait long enough for more clarity before making a decision.", goals: ["your composure in unclear situations", "your cool head despite open questions", "your readiness to decide without complete information"] },
      low: { good: "you make sure open questions really get resolved instead of carrying them along unanswered.", bad: "you noticeably slow down in unclear situations because you miss the solid ground you usually work from.", goals: ["your insistence on really resolving open questions", "your sense of when clarity is missing", "your reliability as soon as the situation is clear"] }
    }
  };

  var DIM_CONTENT = {
    impact: {
      high: { title: "You are goal-driven and get things done.", desc: "Once a goal is set, you get things moving. You like taking responsibility for results and setbacks rarely unsettle you. Even under time pressure, you keep the actual goal in sight and make decisions rather than waiting around.", good: "you stick to your goals with determination, take on responsibility of your own accord and keep a clear head even under pressure.", bad: "you sometimes hold on to a plan for too long and rarely show when something is really weighing on you.", goals: ["your persistence on longer projects", "your sense of the right moment to get started yourself", "your willingness to take responsibility", "your calm under time pressure"] },
      low: { title: "You are thoughtful and take your time with the next step.", desc: "You approach projects with care and weigh things up before committing. Instead of diving straight in, you first check whether the path really is the right one. This protects you from getting caught up in projects that later turn out to be wrong.", good: "you check carefully before committing to a goal, which means you rarely make hasty decisions.", bad: "you sometimes find it hard to get going because you are still weighing things up instead of making a start.", goals: ["your careful deliberation before important decisions", "your openness to rethinking a plan", "your thoughtfulness under time pressure", "your sense of when a goal is truly worth pursuing"] }
    },
    clarity: {
      high: { title: "You are analytical and keep the big picture in view.", desc: "You like to get to the bottom of things and quickly fit new information into a bigger picture. Before you decide, you calmly consider how things connect and weigh up several perspectives. Structure gives you confidence, especially when a topic becomes complex.", good: "you quickly see how things connect, organize complex topics neatly and make well-considered decisions.", bad: "you sometimes get lost in the details and take longer over a decision than others expect.", goals: ["your eye for hidden connections", "your willingness to learn from experience", "your ability to bring order to confusing topics", "your thorough review of important decisions"] },
      low: { title: "You decide intuitively and stay ready to act.", desc: "You like to trust your instincts and make decisions swiftly rather than analyzing every detail first. This keeps you ready to act, even when not all the information is available.", good: "you make sound decisions quickly, even under time pressure, without getting lost in analysis.", bad: "you sometimes overlook important details in complex topics because there is no thorough review.", goals: ["your ability to decide quickly", "your good gut instinct", "your ability to act even with incomplete information", "your pragmatic approach"] }
    },
    connection: {
      high: { title: "You find the right balance in working with others.", desc: "You approach others openly and bring different perspectives together. In a team, you pay attention both to the result and to how the journey there feels for everyone involved. You sense tensions early and actively help to resolve them.", good: "you approach others openly, quickly sense how a situation feels for them and bring viewpoints together.", bad: "you tend to hold back in large groups and sometimes take too much of other people's worries home with you.", goals: ["your open approach to different people", "your sense for unspoken tensions", "your ability to find shared solutions", "your clear, self-assured communication"] },
      low: { title: "You work on your topics with focus and independence.", desc: "You prefer to work on your own with concentration and coordinate with others at specific points rather than being in constant exchange. This gives you room to get to the heart of topics.", good: "you work with focus and ownership, without depending on constant coordination.", bad: "you sometimes involve others later than the team would like.", goals: ["your focused, independent way of working", "the depth you bring to individual topics", "the clarity of your own position", "your efficiency without lots of coordination rounds"] }
    },
    vision: {
      high: { title: "You are curious and actively embrace change.", desc: "You are open to new things and see change as an opportunity rather than a risk. New ideas and unfamiliar paths appeal to you, even when they are still untested.", good: "you approach new ideas with curiosity and often bring fresh ideas to the team yourself.", bad: "you sometimes lose patience with proven but slower processes.", goals: ["your openness to new ideas", "your courage to try unfamiliar paths", "your quick adjustment to change", "your ability to get others excited about new things"] },
      low: { title: "You examine new things carefully before you act.", desc: "For you, change is not an end in itself. You prefer to examine new ideas closely before getting involved, and you stick with proven ways as long as they work. This gives you stability, especially when a lot is changing at once.", good: "you give new ideas serious consideration before getting involved, and you give change processes the stability they need.", bad: "you need a little longer to reorient yourself when plans change suddenly.", goals: ["your careful review of new approaches", "your willingness to learn from projects", "your stability in times of change", "your eye for what has already proven itself"] }
    }
  };

  var ARCHETYPES = {
    "clarity-impact": { name: "The Implementer", desc: "You approach challenges in a structured way, take on responsibility and never lose sight of the goal, even under pressure. Your Clarity ensures well-considered decisions, and your Impact turns them into visible results." },
    "connection-impact": { name: "The Motivator", desc: "You get things rolling and bring the people around you along with you. You win people over not only through pace but through genuine exchange — your team can tell that, for you, results and working together go hand in hand." },
    "impact-vision": { name: "The Pioneer", desc: "You try out new paths and follow them through to the end. While others are still weighing things up, you have long since taken the first step — and you stay with it until something real comes of it." },
    "clarity-connection": { name: "The Mediator", desc: "You bring clarity to complex situations while always keeping an eye on how the people around you are doing. Your strength lies in presenting difficult topics in a way that brings everyone involved along." },
    "clarity-vision": { name: "The Thought Leader", desc: "You get to grips with new topics quickly and recognize early on where things could be heading. For you, structure and curiosity are not a contradiction — you organize ideas instead of discarding them." },
    "connection-vision": { name: "The Catalyst", desc: "You bring new ideas to the team and at the same time make sure they fall on receptive ears. Change works with you because you can inspire people, rather than just having to convince them." },
    "balanced-high": { name: "The All-Rounder", desc: "You are solidly positioned in all four areas, without any one of them clearly dominating. This makes you versatile — depending on the situation, you can flexibly focus on whatever is needed most." },
    "balanced-low": { name: "The Explorer", desc: "Your profile doesn't show a clear focus yet — that is not a disadvantage, but a sign that you can show different sides of yourself in many situations. Over time, it often becomes clear by itself where your strengths come into their own." }
  };

  var PANEL_CONTENT = {
    impact: {
      high: {
        keep: "Stay the person who sees a goal through — your staying power is a real asset for your team, especially on demanding projects.",
        change: "Check deliberately along the way whether the goal still makes sense. Build in fixed points at which you question your approach again, instead of pursuing it automatically.",
        start: "Get an outside opinion midway through important projects. Brief feedback from someone else can show early on whether you are still on the right course.",
        tips: [
          { t: "Break big goals into stages.", p: "Short, visible milestones make your staying power easier for others to follow and give everyone an extra boost of motivation." },
          { t: "Say openly when you are holding on to a goal.", p: "That way, others know that a pause in progress doesn't mean giving up, but is part of the process." },
          { t: "Ask targeted questions when a project stalls.", p: "Your sense of the bigger picture helps you put obstacles into perspective before they become a problem." },
          { t: "Consciously celebrate milestones you reach.", p: "This makes your perseverance visible to yourself and gives you energy for the next stage." }
        ]
      },
      low: {
        keep: "Keep up your habit of checking a goal before committing to it — it saves your team detours that others only notice late.",
        change: "Set yourself a deadline for weighing things up. If nothing decisive has come up by then, that's a good sign it's time to get going.",
        start: "Start new projects with the smallest meaningful step. A first step often gives you more clarity than another round of thinking.",
        tips: [
          { t: "Note what helps you get started.", p: "Once you know which condition makes starting easy for you, you can deliberately create it for your next project." },
          { t: "Speak up early when something becomes too much.", p: "Others can only support you if they notice where the pressure lies — this open signal is a real strength." },
          { t: "Deliberately take on a task that would otherwise be left undone.", p: "A manageable task under your own responsibility shows you what taking the lead feels like, without much at stake." },
          { t: "Write down interim progress.", p: "That way you can see for yourself how much has already moved forward, even if the pace doesn't feel that way to you." }
        ]
      }
    },
    clarity: {
      high: {
        keep: "Bring structure wherever it's missing. Your ability to switch between a fixed plan and flexibility is especially helpful in situations that keep changing.",
        change: "Decide faster between options of equal value. When several approaches are similarly good, a simple rule of thumb keeps the choice from taking unnecessarily long.",
        start: "Set up fixed routines for recurring tasks. A simple standard process frees you up for the topics that really need careful consideration.",
        tips: [
          { t: "Visualize complex topics early.", p: "A simple sketch or list makes your way of organizing things instantly clear to others." },
          { t: "Actively offer your structure.", p: "In confusing situations, it often helps the team if you share your plan early instead of keeping it to yourself." },
          { t: "Deliberately leave room for deviations.", p: "Not every process has to be perfectly organized from the start — sometimes structure can emerge along the way." },
          { t: "Tidy up regularly.", p: "Short, fixed times for sorting out tasks and documents keep your overview intact in the long run." }
        ]
      },
      low: {
        keep: "Keep trusting your speed when it comes to decisions — in situations where others are still weighing things up, you keep the process moving.",
        change: "For the few truly big decisions, deliberately take more time than usual. Not every decision needs it, but these do.",
        start: "Before you start, note down the two or three things that have to be right at the end. A short list is enough to make sure you don't miss what matters most.",
        tips: [
          { t: "Let a second person take a quick look.", p: "A fresh pair of eyes often finds the detail you missed at speed in just two minutes." },
          { t: "Ask about the desired result when an assignment is unclear.", p: "A single question at the start saves you a whole extra loop later on." },
          { t: "Collect recurring tasks in a simple list.", p: "Even a rough system is enough to make sure nothing falls through the cracks — it doesn't have to be perfect." },
          { t: "Take a moment to look back after bigger projects.", p: "Ten minutes is enough to note what you would do differently next time." }
        ]
      }
    },
    connection: {
      high: {
        keep: "Stay the person who brings viewpoints together — this balancing role in a team often only becomes visible once it's missing.",
        change: "Involve others in your thinking earlier. A quick update to the team prevents coordination from happening only at the very end.",
        start: "Make the division of tasks in groups more visible. A clear split that everyone can see makes it easier for all to keep track.",
        tips: [
          { t: "Deliberately moderate between differing opinions.", p: "Your balancing nature is especially valuable in situations where positions threaten to harden." },
          { t: "Make individual contributions visible.", p: "A brief word of recognition strengthens the cohesion you are building in the team." },
          { t: "Actively bring in voices that have stayed quiet.", p: "That way, the collaboration you foster can be felt by the quieter members of the team too." },
          { t: "Clarify roles early on.", p: "This prevents your balancing nature from coming at the expense of your own position." }
        ]
      },
      low: {
        keep: "Hold on to your ability to immerse yourself in a topic — this undivided concentration is something many teams lack.",
        change: "Share interim progress earlier, even if not everything is finished yet. For others, an unfinished version is usually more valuable than none at all.",
        start: "Seek out one conversation a week outside your immediate circle. A single contact is enough to broaden your view of your own topic.",
        tips: [
          { t: "Say at the outset how you'd like to work.", p: "When others know you need time to yourself, your reserve won't be mistaken for lack of interest." },
          { t: "Actively contribute your view once per meeting.", p: "Your perspective is well thought out — but it only helps others if they actually hear it." },
          { t: "Ask why when opinions differ.", p: "An honest question gets you further, faster, than trying to defend your own view." },
          { t: "Deliberately keep a few contacts warm.", p: "A quick call every now and then maintains exactly the reliable relationships that are your strength." }
        ]
      }
    },
    vision: {
      high: {
        keep: "Keep contributing the ideas nobody else in the team would come up with — that's where the approaches come from that later seem obvious.",
        change: "Finish one idea before you start the next. The real value usually only emerges in the final third of implementation.",
        start: "With established processes, first ask why they exist. Sometimes there's a reason behind them that a new approach needs to take into account.",
        tips: [
          { t: "Test new approaches on a small scale first.", p: "A quick trial convinces skeptics more than any argument — and costs little if it doesn't work out." },
          { t: "Explain the benefit, not just the idea.", p: "People who understand what will concretely improve are far more likely to follow an unfamiliar path." },
          { t: "Give the proven a fair chance.", p: "Not every established process is outdated — some work precisely because they are unspectacular." },
          { t: "Keep a record of what you've tried.", p: "A short note on each attempt turns individual experiments into real, hard-won knowledge over time." }
        ]
      },
      low: {
        keep: "Keep giving change processes the stability they need — your thoroughness ensures that new ideas are implemented properly.",
        change: "When plans change, deliberately allow yourself a short transition period instead of resisting straight away.",
        start: "When facing change, first ask yourself about the opportunity, not the risk. This can usefully complement your natural caution.",
        tips: [
          { t: "Give yourself a short time to reflect instead of a long one.", p: "A deliberate time limit helps you move toward a decision faster without losing your thoroughness." },
          { t: "Ask yourself what the worst case would be.", p: "It often turns out that adapting faster is less risky than it feels." },
          { t: "Get a second opinion on bigger changes.", p: "A brief outside perspective can help you gain clarity more quickly." },
          { t: "Practice on small decisions.", p: "Making small adjustments swiftly and often builds confidence for the bigger ones too." }
        ]
      }
    }
  };


  /* Areas and facets: order, labels, scale poles, colors.
     The "de" keys are kept for compatibility with the page code; in this
     English file they hold the English subtitle shown under the name. */
  var DIM_META = {
    impact: { de: "Drive & delivery", color: "#C4462B", facets: ["drive", "initiative", "ownership", "resilience"] },
    clarity: { de: "Thinking & structure", color: "#2E6FA3", facets: ["focus", "insight", "structure", "precision"] },
    connection: { de: "People & communication", color: "#2E7D4C", facets: ["connect", "empathy", "teamwork", "voice"] },
    vision: { de: "Openness & change", color: "#7B5FA6", facets: ["curiosity", "growth", "adaptability", "composure"] }
  };

  var FACET_META = {
    drive: { en: "Drive", de: "goal persistence", low: "Adaptable", high: "Persistent", dim: "impact" },
    initiative: { en: "Initiative", de: "self-starting", low: "Waits and sees", high: "Self-starting", dim: "impact" },
    ownership: { en: "Ownership", de: "taking responsibility", low: "Likes to delegate", high: "Likes to take charge", dim: "impact" },
    resilience: { en: "Resilience", de: "emotional stability under pressure", low: "Reacts sensitively", high: "Stays calm", dim: "impact" },
    focus: { en: "Focus", de: "analytical thinking", low: "Intuitive", high: "Analytical", dim: "clarity" },
    insight: { en: "Insight", de: "willingness to reflect", low: "Spontaneous", high: "Reflective", dim: "clarity" },
    structure: { en: "Structure", de: "preference for structure", low: "Flexible", high: "Structured", dim: "clarity" },
    precision: { en: "Precision", de: "careful judgment", low: "Decides quickly", high: "Checks carefully", dim: "clarity" },
    connect: { en: "Connect", de: "reaching out to people", low: "Reserved", high: "Outgoing", dim: "connection" },
    empathy: { en: "Empathy", de: "perspective-taking", low: "Matter-of-fact", high: "Empathetic", dim: "connection" },
    teamwork: { en: "Teamwork", de: "cooperation", low: "Independent", high: "Cooperative", dim: "connection" },
    voice: { en: "Voice", de: "confident communication", low: "Reserved", high: "Self-assured", dim: "connection" },
    curiosity: { en: "Curiosity", de: "openness to ideas", low: "Prefers the proven", high: "Open to ideas", dim: "vision" },
    growth: { en: "Growth", de: "willingness to learn", low: "Experience-based", high: "Learning-oriented", dim: "vision" },
    adaptability: { en: "Adaptability", de: "openness to change", low: "Seeks stability", high: "Embraces change", dim: "vision" },
    composure: { en: "Composure", de: "handling uncertainty constructively", low: "Seeks clarity", high: "Tolerates uncertainty", dim: "vision" }
  };
  global.HCP_INHALTE = {
    DIM_LABEL: DIM_LABEL,
    FACET_CONTENT: FACET_CONTENT,
    DIM_CONTENT: DIM_CONTENT,
    ARCHETYPES: ARCHETYPES,
    PANEL_CONTENT: PANEL_CONTENT,
    DIM_META: DIM_META,
    FACET_META: FACET_META
  };
})(this);
