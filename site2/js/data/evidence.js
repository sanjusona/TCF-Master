/* ============================================================
   data/evidence.js — the POC's evidence tables (pages 8–14)
   Every claim carries a label: [Official] [Verified practice] [Testimonial]
   [Coach] [Marketing] and hours/background or "unknown" — never guessed.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- success stories / influencer profiles (POC p8–10) ---------- */
  const STORIES = [
    { name: 'Srishti Singh', handle: '@from.srishti', claim: 'CLB 7 in 4 months, age 36',
      start: 'Absolute beginner', hours: '600h+ self-study (~5h/day) + ~150h speaking with her husband + 1-on-1 tutor',
      type: 'Testimonial + guide', label: 'testimonial',
      detail: 'The most-cited fast case. Her own numbers explain it: 600+ hours of self-study, a husband sitting 3h/day of speaking practice from mid-February, and a tutor. That is Plan A/B intensity, not a shortcut.',
      method: ['Exam strategy, not the whole language: A1–B2 grammar rearranged by exam usefulness', 'Month 1 slow basics — numbers, present, pronunciation, 3–4h/day', 'Less is more: Alexa + Perfect French with Dylane (concepts), TV5MONDE + RFI + Easy French (listening), Radio-Canada (reading), Reussir TCF only for speaking/writing', 'Speaking from day 1: record, repeat, shadow with a transcript milliseconds behind, break Task 3 into intro-only drills', 'Systems: tracker, vocab + translation + writing web apps, mistake assessment, short/mid/long targets', 'Plateau at end of month 2 felt like zero progress — then compounding'],
      caveat: 'Do not copy the "4 months" headline without the 600h + 2 people + tutor context.',
      takeaway: 'Copy the less-is-more stack, the theme templates, intro-first speaking drills and the tracker.' },

    { name: 'PrettyComfyCroissant', handle: 'u/PrettyComfyCroissant · r/canadaexpressentry', claim: 'CLB 7 in 7 months · CRS 536 → 593',
      start: 'Romanian', hours: 'Not stated · hidden advantage: Portuguese + CLB 7 Spanish',
      type: 'Reddit testimonial', label: 'testimonial',
      detail: 'How French got an ITA. Core tenses only; ChatGPT for vocab themes; innerFrench + French with Panache with transcripts; ~20 Reussir listening mocks; writing corrected by ChatGPT; daily tutor speaking mock on Task 3.',
      method: ['Core tenses only, no exotic grammar', 'Theme vocabulary built with an AI by topic', '20 listening mocks', 'Daily tutor mock on speaking Task 3'],
      caveat: 'Portuguese + CLB 7 Spanish is a huge hidden advantage. Treat the 7 months as the fast tail of the distribution.',
      takeaway: 'Core tenses + 20 listening mocks + tutor Task 3 practice is the repeatable part.' },

    { name: 'TCFNotebook author', handle: 'TCFNotebook (community author)', claim: 'Scored C2 / C2 / C1 / B2',
      start: 'Unknown', hours: 'Unknown · daily system described',
      type: 'Verified practice', label: 'verified',
      detail: 'Anki + one timed test daily; TV5MONDE every other day; Preply tutor 2–3×/week; YouTube on topics he liked with French subtitles; RFI listen-then-transcript; real press via Culturetheque/Cafeyn and Radio-Canada; BonPatron correction; Reussir TCF topics; loop: record → correct → redo; phone and life in French.',
      method: ['Anki daily, sentence cards', 'One timed test every day', 'Tutor 2–3×/week', 'Listen then read the transcript', 'Real press, not graded readers'],
      caveat: 'Daily tutor is a paid accelerator most learners do not have.',
      takeaway: 'The listen-then-transcript loop and the record-correct-redo loop are free and repeatable.' },

    { name: 'TruFrench', handle: 'Facebook · TruFrench', claim: 'CLB 6 in 3 months, speaking 9/20',
      start: 'Unknown', hours: 'Unknown',
      type: 'Coach testimonial', label: 'coach',
      detail: 'Useful as a ceiling marker: from a low base, three months produced CLB 6 with speaking at 9/20 — one point short of CLB 7. The famous wall.',
      method: ['Three-month intensive with coach'],
      caveat: 'Speaking 9/20 is the most common failing score in TCF Canada communities.',
      takeaway: 'Plan for the speaking wall: 9 → 10 is a specific skill, not general fluency.' },

    { name: 'Learn French with Anks', handle: '@learnfrenchwithanks', claim: 'CLB 7 in 7 months',
      start: 'Unknown', hours: 'Unknown',
      type: 'Testimonial / coach', label: 'coach',
      detail: 'Another 7-month CLB 7 claim. Method not publicly detailed.',
      method: [], caveat: 'No hours, no starting level given.', takeaway: 'Consistent with the 7-month band at moderate intensity.' },

    { name: 'French with Ghuman', handle: '@french.with.ghuman', claim: 'Beginner to CLB 5 in 3 months',
      start: 'Beginner', hours: 'Unknown',
      type: 'Coach — honest target', label: 'coach',
      detail: 'Three months from beginner to CLB 5. An honest, modest target — which makes it more credible than the CLB 7 claims.',
      method: ['Three months, CLB 5 target'],
      caveat: 'Still a coach selling a course.',
      takeaway: 'CLB 5 in 3 months from zero is about right — use it as a real checkpoint at week 12–14.' },

    { name: 'CLB 7 Academy', handle: '@clb7academybysahil', claim: 'Academy results',
      start: 'Unknown', hours: 'Unknown',
      type: 'Coach marketing', label: 'marketing',
      detail: 'Screenshots of results, no hours or starting level.',
      method: [], caveat: 'Survivorship bias: failures do not post reels.', takeaway: 'Ignore timelines in marketing; keep the method if it names one.' },

    { name: 'PrepMyFrench', handle: 'PrepMyFrench', claim: 'Zero to NCLC 7 in 6 months at 2–3h/day',
      start: 'Zero', hours: '2–3h/day',
      type: 'Marketing', label: 'marketing',
      detail: 'Possible only at the top end, with a tutor.',
      method: [], caveat: 'Sales claim. 6 months × 6 days × 3h = ~470h, below the 600h honest range.', takeaway: 'Label as marketing if cited.' },

    { name: 'TCF Base', handle: 'TCF Base', claim: 'CLB 7 in 6 months at 45–60 min/day',
      start: 'Zero', hours: '45–60 min/day',
      type: 'Marketing', label: 'marketing',
      detail: 'Do not repeat: 6 months × 6 days × 1h ≈ 180h. The hour maths fails.',
      method: [], caveat: 'Hour maths fails by a factor of three.', takeaway: 'Use as the example of a timeline to distrust.' },

    { name: 'ILSphere reality check', handle: 'ilsphere.com', claim: '4 months: CLB 5 realistic; CLB 7 from zero is rare',
      start: 'Zero', hours: '—',
      type: 'Reality check', label: 'verified',
      detail: 'Agrees with the hours maths: four months from zero lands around CLB 5.',
      method: [], caveat: '—', takeaway: 'Matches the plan engine.' }
  ];

  /* ---------- the timeline truth table (POC p6) ---------- */
  const WEEKLY_TRUTH = [
    { week: 3.5, label: '30 min/day', toCLB7: '~3 years', sixMonths: 'A1–A2 foundation' },
    { week: 7, label: '1h/day', toCLB7: '18–24 mo', sixMonths: 'A2 to early B1' },
    { week: 10, label: '1.5h/day', toCLB7: '13–15 mo', sixMonths: 'B1, CLB 5–6 range' },
    { week: 15, label: '2.5h/day', toCLB7: '9–10 mo', sixMonths: 'B1+ / near CLB 7 if efficient' },
    { week: 21, label: '3h/day', toCLB7: '6–8 mo', sixMonths: 'CLB 7 possible with tutor + mocks' },
    { week: 28, label: '4h+/day', toCLB7: '5–6 mo', sixMonths: 'CLB 7–8 sprint territory' }
  ];

  /* ---------- red flags to teach (POC p10) ---------- */
  const RED_FLAGS = [
    'Guaranteed CLB 7 in 90 days',
    '"Real past papers" for sale — FEI papers are confidential; selling them is forbidden',
    'Price only by DM',
    'No starting level and no hours stated',
    'Screenshots without a name and a date',
    'Duolingo-only claims'
  ];

  /* ---------- community entry points (POC p10) ---------- */
  const COMMUNITIES = [
    { name: 'r/canadaexpressentry', url: 'https://www.reddit.com/r/canadaexpressentry/', what: 'ITA stories, CRS maths, booking waits' },
    { name: 'r/learnfrench', url: 'https://www.reddit.com/r/learnfrench/', what: 'General method, resources, plateau support' },
    { name: 'r/Frenchlearningforpr', url: 'https://www.reddit.com/r/Frenchlearningforpr/', what: 'The most common wall: speaking 9/20' },
    { name: 'FrenchPathCanada', url: 'https://frenchpathcanada.com', what: 'Reddit thread collections, failure patterns, exam-day questions' }
  ];

  /* ---------- resources stack (POC p12–14) ---------- */
  const RESOURCES = [
    /* --- concepts & grammar --- */
    { skill: 'grammar', name: 'Learn French with Alexa', level: 'A0–A2', price: 'free', url: 'https://www.youtube.com/@learnfrenchwithalexa',
      what: 'Grammar explained in English. Ordered playlists.', when: 'A0–B1', min: '10–20 min per lesson',
      caveat: 'Too English-heavy after B1 — use as a look-up, not a binge.' },
    { skill: 'grammar', name: 'Perfect French with Dylane', level: 'A0–B1', price: 'free', url: 'https://www.youtube.com/@FrenchwithDylane',
      what: 'Concept clarity. Part of the Srishti stack.', when: 'A0–B1', min: '10 min',
      caveat: '' },
    { skill: 'grammar', name: 'Practice Makes Perfect: Complete French Grammar', level: 'A1–B2', price: 'paid', url: 'https://www.amazon.com/dp/1260452449',
      what: 'The workbook used in the fast-case stack (Heminway).', when: 'A1–B2', min: '20 min/day',
      caveat: 'A book, not a site.' },
    { skill: 'grammar', name: 'Lingolia French', level: 'A1–C1', price: 'free', url: 'https://francais.lingolia.com',
      what: 'Clear grammar reference with exercises by level.', when: 'Any time you need a rule', min: '10 min',
      caveat: 'General French, not exam-timed.' },

    /* --- listening --- */
    { skill: 'listening', name: 'RFI — Journal en français facile', level: 'A2–B1', price: 'free', url: 'https://francaisfacile.rfi.fr',
      what: 'Daily 10-minute news in simplified French, with the transcript.', when: 'Daily from week 1', min: '10 min',
      caveat: 'Accept cookies or the exercises hide.' },
    { skill: 'listening', name: 'TV5MONDE — Apprendre le français (TCF)', level: 'A1–C2', price: 'free', url: 'https://apprendre.tv5monde.com/fr/tcf',
      what: '600+ questions in 17 series, including a 90-minute simulator.', when: 'Every other day', min: '20–30 min',
      caveat: 'The TCF tout public format includes language structures — skip that section, TCF Canada has none.' },
    { skill: 'listening', name: 'Easy French / Super Easy French', level: 'A2–B1', price: 'free', url: 'https://www.youtube.com/@EasyFrench',
      what: 'Street interviews with French and English subtitles. "Super Easy" episodes are slow.', when: 'Daily from week 1', min: '10–15 min',
      caveat: 'Hide the English subtitle line after the first two weeks.' },
    { skill: 'listening', name: 'innerFrench (Hugo)', level: 'B1–B2', price: 'free', url: 'https://innerfrench.com',
      what: 'Clear, slowed monologues on exam themes. Builds stamina.', when: 'B1 onward', min: '15–20 min',
      caveat: '' },
    { skill: 'listening', name: 'Français Authentique', level: 'B1–B2', price: 'free', url: 'https://www.youtube.com/@FrancaisAuthentique',
      what: 'Long natural listening for commute and housework.', when: 'B1 onward', min: '20+ min',
      caveat: 'Mostly slow, careful French; not native speed.' },
    { skill: 'listening', name: 'Radio-Canada Info', level: 'B2+', price: 'free', url: 'https://ici.radio-canada.ca',
      what: 'Canadian accents and argument. Native speed.', when: 'B2 onward', min: '10 min',
      caveat: 'Start with the headlines, not the panel shows.' },

    /* --- reading --- */
    { skill: 'reading', name: 'Radio-Canada — articles & newsletters', level: 'A2+', price: 'free', url: 'https://ici.radio-canada.ca',
      what: 'Canadian news. Builds exam vocabulary and argument.', when: 'From A2, 15 min/day', min: '15 min',
      caveat: 'Choose short articles at first.' },
    { skill: 'reading', name: 'Le Monde — explainers', level: 'B2', price: 'paid', url: 'https://www.lemonde.fr',
      what: 'Editorials and explainers for reading at native speed.', when: 'B2', min: '15 min',
      caveat: 'Paywall after a few articles.' },

    /* --- exam --- */
    { skill: 'exam', name: 'FEI — TCF Canada official', level: 'all', price: 'free', url: 'https://www.france-education-international.fr',
      what: 'Format, candidate handbook, 14 sample items, writing and speaking topics.', when: 'Before you book', min: '20 min',
      caveat: 'Samples only — there is no official timed test.' },
    { skill: 'exam', name: 'Reussir TCF Canada', level: 'B1–C1', price: 'paid', url: 'https://www.reussir-tcfcanada.com',
      what: '3 free tests, then paid plans. Speaking and writing topics, 10–11 mocks.', when: 'B1 onward', min: '30 min',
      caveat: 'Paid after 3 free tests — the most-cited platform by people who passed.' },
    { skill: 'exam', name: 'TCF Leap / NCLC Prep (free mocks)', level: 'A1–C1', price: 'free', url: 'https://tcfleap.com',
      what: 'Free 39-question listening and reading mocks with topics.', when: 'B1 onward', min: '60 min',
      caveat: 'Unofficial — estimates only.' },

    /* --- speaking --- */
    { skill: 'speaking', name: 'Frenchify / AYOUB TCF', level: 'B1–C1', price: 'free', url: 'https://www.youtube.com/@frenchify',
      what: 'TCF-specific speaking and writing drills, mock orals.', when: 'B1 onward', min: '20 min',
      caveat: 'Some paid modules.' },
    { skill: 'speaking', name: 'Tutor on Preply / italki', level: 'B1+', price: 'paid', url: 'https://preply.com',
      what: 'The single biggest accelerator in every testimonial: correction you cannot give yourself.', when: 'From B1, 1–3×/week', min: '30–60 min',
      caveat: 'No free site grades speaking like an examiner. If there is no tutor, use a language partner + the self-rubric.' },
    { skill: 'writing', name: 'BonPatron', level: 'A2–B2', price: 'free', url: 'https://bonpatron.com',
      what: 'Automatic grammar and spelling check off French text.', when: 'After every written task', min: '5 min',
      caveat: 'It finds errors; it will not grade the task.' },

    /* --- vocabulary --- */
    { skill: 'vocab', name: 'Anki (or the built-in SRS)', level: 'A0–C1', price: 'free', url: 'https://apps.ankiweb.net',
      what: 'Sentence cards and theme vocabulary — not word lists alone.', when: 'Daily, 10–20 min', min: '10–20 min',
      caveat: 'The built-in SRS in this site already schedules your decks.' },

    /* --- YouTube channels by level (POC p13) --- */
    { skill: 'youtube', name: 'Comme une Française', level: 'A2–B1', price: 'free', url: 'https://www.youtube.com/@Commeunefrancaise',
      what: 'Real spoken French explained in English.', when: 'A2–B1', min: '10 min', caveat: '' },
    { skill: 'youtube', name: 'Français avec Pierre', level: 'A1–B2', price: 'free', url: 'https://www.youtube.com/@FrancaisavecPierre',
      what: 'Lessons, dictées, exam tips for DELF/TCF/TEF. Lessons taught entirely in French.', when: 'A1–B2', min: '15 min', caveat: '' },
    { skill: 'youtube', name: 'Piece of French', level: 'A2–B1', price: 'free', url: 'https://www.youtube.com/@PieceOfFrench',
      what: 'Daily-life vlog listening.', when: 'A2–B1', min: '10 min', caveat: '' },
    { skill: 'youtube', name: '1 Jour 1 Question', level: 'A2–B1', price: 'free', url: 'https://www.youtube.com/@1jour1question',
      what: 'Short animated native videos made for French children — perfect B1 input.', when: 'A2–B1', min: '5 min', caveat: '' },
    { skill: 'youtube', name: 'Alice Ayel', level: 'A1–B1', price: 'free', url: 'https://www.youtube.com/@aliceayel',
      what: 'Stories with drawings, no translation. Comprehensible input.', when: 'A1–B1', min: '15 min', caveat: '' },
    { skill: 'youtube', name: 'Cours de Français Gratuit pour Débutants', level: 'A0–A1', price: 'free', url: 'https://www.youtube.com/watch?v=2sCXhPefmz8',
      what: 'Français avec Pierre teaching entirely in French with a whiteboard — the bridge out of English instruction.', when: 'A0 on-ramp', min: '15 min', caveat: '' }
  ];

  /* ---------- the IELTS-free "how to read a score" helper (POC p5) ---------- */
  const SCORE_NOTES = [
    'IRCC converts each skill separately to NCLC (= CLB in French). One skill below the line = the whole attempt is below, however strong the others.',
    'The famous trap: speaking 9/20 = CLB 6, one point short.',
    'CLB 7 lines: listening 458–502, reading 453–498, writing 10–11, speaking 10–11.',
    'CLB 8 lines: listening 503–522, reading 499–523, writing 12–13, speaking 12–13.'
  ];

  window.DATA_EVIDENCE = { STORIES, WEEKLY_TRUTH, RED_FLAGS, COMMUNITIES, RESOURCES, SCORE_NOTES };
})();
