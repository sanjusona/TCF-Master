/* ============================================================
   data/curriculum.js — the course, in the POC's order
   Phases: A1 (0–12%) · A2 (12–30%) · B1 (30–52%) · B2 (52–85%) · Mock (85–100%)
   Curriculum order NEVER changes — only the daily slice size changes with the plan.
   Each week: title, learn (items), materials (one primary per skill), prove-it task,
   vocab target, phase.
   ============================================================ */
(function () {
  'use strict';

  const Y = (t, id, note) => ({ ty: 'video', t, id, note: note || '' });
  const LNK = (t, url, note) => ({ ty: 'link', t, url, note: note || '' });
  const PR = (t, note) => ({ ty: 'practice', t, note: note || '' });

  /* the five-phase band map — proportions of the whole plan (POC p15–18) */
  const PHASES = [
    { id: 'A1',  name: 'A1 · sounds & survival',      from: 0,    to: 0.12, color: 'blue',
      blurb: 'Sounds right, greet, introduce family, present-tense daily life. Listening is 50% of the time — speaking starts day 1.' },
    { id: 'A2',  name: 'A2 · past, plans, survival',  from: 0.12, to: 0.30, color: 'teal',
      blurb: 'Past stories, plans, shopping / health / travel, simple opinions. First 90-word written task.' },
    { id: 'B1',  name: 'B1 · opinions & news',        from: 0.30, to: 0.52, color: 'gold',
      blurb: 'Opinions with reasons, news comprehension, every exam task in template form. CLB 5 checkpoint around here.' },
    { id: 'B2',  name: 'B2 · argument & precision',   from: 0.52, to: 0.85, color: 'red',
      blurb: 'Argument, concession, nuance, the four exam tasks under time. This is where CLB 7 becomes real.' },
    { id: 'MOCK', name: 'Mock & taper',               from: 0.85, to: 1, color: 'green',
      blurb: 'Timed mocks every 1–2 weeks, weakest skill at 50%, error-type repair only, then a deliberate taper.' }
  ];

  /* 26 weeks of the intensive (6-month) course. Longer plans stretch each week
     proportionally; Sprint compresses. Weeks 1–8 are replaced by the Start-from-Zero
     on-ramp while a learner is still at A0. */
  const WEEKS = [
    /* ---------- A1 ---------- */
    { w: 1, phase: 'A1', level: 'A1', title: 'Sounds, greetings, numbers & your first 60 words',
      learn: ['French alphabet & the 5 accents', 'Nasal vowels an/en/on/in · u vs ou', 'Liaison & silent letters', 'Greetings, je m\'appelle, je suis, j\'ai', 'Numbers 0–100'],
      materials: [Y('French Greetings (French Essentials Lesson 1)', 'hd0_GZHHWeE', 'Alexa · 10 min'),
                  LNK('TV5MONDE A1 sounds exercises', 'https://apprendre.tv5monde.com/fr/tcf', 'free'),
                  PR('Shadow one 2-minute Easy French clip', 'Super Easy French on YouTube')],
      prove: 'Sound quiz (10q) + record a 30-second self-introduction',
      vocab: 60, grammar: ['g-present'],
      exam: 'Nothing exam-shaped yet. Get the ear moving.' },

    { w: 2, phase: 'A1', level: 'A1', title: 'Core verbs, articles & gender',
      learn: ['être, avoir, aller, faire + regular -er verbs', 'Articles le / la / les, un / une', 'Noun gender — learn every word with its article', 'Family & home vocabulary', 'Subject pronouns + on'],
      materials: [Y('French Numbers 1 to 20 (French Essentials Lesson 2)', 'H2-REbL2OU0', 'Alexa'),
                  Y('The French Alphabet (French Essentials Lesson 3)', 'PaOVHdpRAK8', 'Alexa'),
                  PR('Write family/home cards into the SRS', 'target ~200 words by end of week 4')],
      prove: 'Conjugation quiz + describe your family in 5 sentences',
      vocab: 140, grammar: ['g-present'],
      exam: 'Speaking Task 1 is an unprepared interview — start a fact bank of 20 facts.' },

    { w: 3, phase: 'A1', level: 'A1', title: 'Daily life: negation, questions, the time',
      learn: ['-ir / -re verbs', 'Negation ne…pas', 'Questions: est-ce que, qu\'est-ce que, intonation', 'Telling the time + the 24-hour clock', 'Food & routine; reflexive se lever'],
      materials: [Y('Simple Negations — part 1 (French Essentials Lesson 13)', 'Rymbg3PnyL0', 'Alexa'),
                  Y('What Time Is It? — part 1 (French Essentials Lesson 15)', 'hz2gOqBF_kI', 'Alexa'),
                  PR('RFI Journal en français facile, A1 level', 'francaisfacile.rfi.fr · daily, 10 min')],
      prove: 'Listening 10q single-play + write your routine in 60 words',
      vocab: 200, grammar: ['g-questions', 'g-time'],
      exam: 'First written 60-word text — that is the shape of Task 1.' },

    { w: 4, phase: 'A1', level: 'A1', title: 'A1 checkpoint: adjectives, possessives, prepositions',
      learn: ['Adjective agreement (grand / grande)', 'Possessives mon / ma / mes', 'à / de / chez + places', 'vouloir / pouvoir / devoir', 'Comparatives plus / moins'],
      materials: [Y('The French Possessive Adjectives — Mon Ma Mes', 'mikQZVl13VY', 'Alexa'),
                  LNK('TV5MONDE A1 sets', 'https://apprendre.tv5monde.com/fr/tcf', '17 series, 600+ questions'),
                  PR('Mini-mock: listening + reading sections', 'in the Tests tab')],
      prove: 'Mini-mock listening + reading + speaking Task 1',
      vocab: 260, grammar: ['g-conn'],
      exam: 'A1 checkpoint badge. Compare with your day-1 baseline.' },

    /* ---------- A2 ---------- */
    { w: 5, phase: 'A2', level: 'A2', title: 'The past: passé composé',
      learn: ['Passé composé with avoir', 'Agreement basics', 'Time markers: hier, d\'abord, ensuite', 'What you did yesterday / last weekend'],
      materials: [Y('How to build the PASSÉ COMPOSÉ with AVOIR', 'muVni0GxE48', 'French conjugation course'),
                  Y('Ask 5 questions in 3 forms', 'N8kuQTOt5QI', 'questions, three registers'),
                  PR('Write 90 words about your weekend (Task 1 shape)', 'the Writing studio')],
      prove: 'Write the weekend in 90 words (Task 1 shape)',
      vocab: 320, grammar: ['g-pc'],
      exam: 'Past-tense narration in Task 1 is scored immediately.' },

    { w: 6, phase: 'A2', level: 'A2', title: 'Imparfait vs passé composé',
      learn: ['Imparfait endings and use', 'Description vs completed action', 'Childhood, weather, background', 'c\'était / il y avait'],
      materials: [Y('How to build the IMPARFAIT in French', 'CFSZqYHqnvA', 'French conjugation course'),
                  Y('French Imperfect Tense VS Passé Composé Tense', 'JK5OMjjAc8A', 'the contrast'),
                  PR('Listening 15q single-play', 'Tests tab')],
      prove: 'Listening 15 items single-play; write a 6-sentence childhood story',
      vocab: 380, grammar: ['g-imp', 'g-pc'],
      exam: 'This contrast is the exercise examiners love.' },

    { w: 7, phase: 'A2', level: 'A2', title: 'Future & pronouns',
      learn: ['Futur proche (aller + infinitive)', 'il faut + infinitive', 'Object pronouns le / la / les, lui / leur', 'y and en (intro)', 'Plans and intentions'],
      materials: [Y('The FUTUR PROCHE = going to in English', 'UlW3OHHkD5I', 'French conjugation course'),
                  Y('How And When To Use The French Pronouns Y And EN', 'HMVE1S4aRtU', 'lesson 33'),
                  PR('Speaking Task 2 role-play: ask prices and hours', 'Speaking studio')],
      prove: 'Speaking Task 2 role-play: ask prices / hours; write 100 words about next year',
      vocab: 440, grammar: ['g-fut', 'g-pron'],
      exam: 'Asking questions in three forms is what earns Task 2 marks.' },

    { w: 8, phase: 'A2', level: 'A2', title: 'A2 checkpoint: comparisons, connectors, opinion',
      learn: ['Comparatives plus / moins / meilleur', 'Connectors parce que, mais, donc', 'Simple opinions + reasons', 'Weather, health, transport vocabulary'],
      materials: [Y('Practise your French Comparatives — plus que, moins que', 'Mj15n078_XM', 'Alexa'),
                  Y('French Connectors for Beginners (A1)', 'UOnfYUryHtI', 'connectors A1'),
                  LNK('TV5MONDE A2 sets + Radio-Canada headlines', 'https://ici.radio-canada.ca', 'reading from here')],
      prove: 'Half-mock: listening + reading 39q, untimed then timed; write 120 words',
      vocab: 500, grammar: ['g-conn', 'g-rel'],
      exam: 'Plateau warning: this is the week it feels like nothing is improving. It is compounding.' },

    /* ---------- B1 ---------- */
    { w: 9, phase: 'B1', level: 'B1', title: 'Futur simple, conditional, si-clauses',
      learn: ['Futur simple', 'Conditionnel présent (je voudrais, pourriez-vous)', 'si + imparfait', 'Polite requests'],
      materials: [Y('French Imperfect Tense VS Passé Composé Tense', 'JK5OMjjAc8A', 'review the contrast'),
                  LNK('TV5MONDE B1 sets', 'https://apprendre.tv5monde.com/fr/tcf', 'free'),
                  PR('First innerFrench episode (B1 input)', 'innerFrench E01')],
      prove: 'Opinion paragraph 120 words; 15 listening items with transcripts',
      vocab: 580, grammar: ['g-fut', 'g-cond'] },

    { w: 10, phase: 'B1', level: 'B1', title: 'Relative pronouns & complex sentences',
      learn: ['qui, que, dont, où', 'ce qui / ce que', 'Complex sentences with relatives', 'Describing with detail'],
      materials: [Y('Practise your French Comparatives — plus que, moins que', 'Mj15n078_XM', 'warm-up'),
                  PR('innerFrench: 15 minutes daily, subtitles in French', 'never English subtitles after week 2')],
      prove: 'Write 150 words using 4 relatives correctly; shadow 3 minutes aloud',
      vocab: 660, grammar: ['g-rel'] },

    { w: 11, phase: 'B1', level: 'B1', title: 'Subjunctive triggers begin',
      learn: ['il faut que / je veux que / bien que + subjonctif', 'Common irregular stems', 'Necessity, wishes, doubt, emotion'],
      materials: [PR('TV5MONDE B1 series', 'free'), LNK('RFI Journal en français facile', 'https://francaisfacile.rfi.fr', 'daily')],
      prove: '6 opinions using subjunctive structures, recorded',
      vocab: 740, grammar: ['g-subj'] },

    { w: 12, phase: 'B1', level: 'B1', title: 'Connectors & discourse structure',
      learn: ['d\'abord, ensuite, en revanche, par conséquent, en conclusion', 'Ordering ideas', 'Contrast and concession', 'Additive connectors'],
      materials: [Y('Learn French Connectors (A1–B2) for Fluent French Conversation', '21rPAl7QiDk', 'connectors A1–B2'),
                  PR('Rewrite an old text adding 8 connectors', 'Writing studio')],
      prove: 'Rewrite an old text with 8 connectors; speaking Task 3 attempt, 2 min',
      vocab: 820, grammar: ['g-conn'] },

    { w: 13, phase: 'B1', level: 'B1', title: 'Reading method: evidence hunting',
      learn: ['Passive voice & nominalisation', 'Impersonal constructions: on dit que, il est dit que', 'Skim for the evidence sentence', 'Eliminate options that overstate'],
      materials: [LNK('Radio-Canada articles', 'https://ici.radio-canada.ca', '15 min daily from here'),
                  PR('One full reading set, 60-minute clock', 'Tests tab')],
      prove: 'Full reading set under 60 minutes; name the evidence sentence for every miss',
      vocab: 900, grammar: ['g-passive'] },

    { w: 14, phase: 'B1', level: 'B1', title: 'Listening method: hold the gist',
      learn: ['Connected speech, elision', 'Numbers, dates, prices', 'Holding meaning across a single play', 'Question comes AFTER the audio'],
      materials: [PR('Full listening set, 35-minute clock', 'Tests tab'),
                  LNK('RFI 12–13 listening sets ×16 questions', 'https://francaisfacile.rfi.fr', 'free, with transcripts')],
      prove: 'Full listening set, 35-minute clock, 15-minute no-pause listening',
      vocab: 980, grammar: [] },

    { w: 15, phase: 'B1', level: 'B1', title: 'Writing Task 1 & Task 2 formats',
      learn: ['Task 1: greeting – reason – details – request (60–120 words)', 'Task 2: hook – story – opinion – recommendation (120–150)', 'tu vs vous register', 'Salutations & formality'],
      materials: [LNK('FEI sample papers', 'https://www.france-education-international.fr', '14 sample items'),
                  PR('Task 1 in 15 minutes, Task 2 in 25 minutes', 'Writing studio')],
      prove: 'Task 1 and Task 2 under the clock, word-count discipline',
      vocab: 1060, grammar: ['g-reg'] },

    { w: 16, phase: 'B1', level: 'B1', title: 'Speaking Task 3: build the argument bank',
      learn: ['Position – argument – example – concession – resolution', 'Eight recurring themes', 'Concession: certes… cependant', 'Hypothesis: si + imparfait'],
      materials: [PR('Argument bank: 2 FOR and 2 AGAINST for 3 themes', 'Speaking studio'),
                  Y('TCF | Speaking Test Simulation: Task 1', 'xBx9AZVhP5Q', 'see the format')],
      prove: '4-minute Task 3 monologue recorded; identify where you paused > 3s',
      vocab: 1140, grammar: ['g-cond'] },

    { w: 17, phase: 'B1', level: 'B1', title: 'B1 checkpoint: full writing set',
      learn: ['All three writing tasks in one sitting', 'Register control', 'Connector range', 'Word-count discipline'],
      materials: [PR('All 3 writing tasks, 60 minutes total', 'Writing studio'),
                  LNK('TV5MONDE B1 series', 'https://apprendre.tv5monde.com/fr/tcf', 'free')],
      prove: 'Full writing set timed at 60 minutes; compare with week 8',
      vocab: 1220, grammar: [] },

    /* ---------- B2 ---------- */
    { w: 18, phase: 'B2', level: 'B2', title: 'B2 build: argument & nuance',
      learn: ['Concession with bien que / quoique / malgré', 'Passive voice', 'Nominalisation', 'Debate themes: telework, social media, housing, health, education, environment, immigration'],
      materials: [PR('Timed section, rotating skill', 'Tests tab'),
                  LNK('innerFrench episodes', 'https://innerfrench.com', 'B1→B2, subtitles')],
      prove: 'Timed section (rotating) + Task 3 full 4m30',
      vocab: 1320, grammar: ['g-subj', 'g-passive'] },

    { w: 19, phase: 'B2', level: 'B2', title: 'Listening single-play traps',
      learn: ['Distractors that repeat a word from the audio', 'Holding numbers and negations', 'Answering after one listen', 'Speed: 0.75 / 1 / 1.25 in practice only'],
      materials: [PR('One full listening set, no replay', 'Tests tab'),
                  LNK('Le Monde explainers / Radio-Canada native speed', 'https://www.lemonde.fr', 'B2+')],
      prove: 'Full listening set + analyse every miss by trap type',
      vocab: 1400, grammar: [] },

    { w: 20, phase: 'B2', level: 'B2', title: 'Reading speed & elimination',
      learn: ['90 seconds a question', 'Elimination marking', 'Words-per-minute tracker', 'Never read the whole text first'],
      materials: [PR('One full reading set, 60 minutes', 'Tests tab')],
      prove: 'Full reading set + words-per-minute measurement',
      vocab: 1480, grammar: [] },

    { w: 21, phase: 'B2', level: 'B2', title: 'Writing Task 3: compare two documents',
      learn: ['Summarise document 1', 'Summarise document 2', 'Your opinion + example', 'Conclusion (120–180 words)'],
      materials: [PR('Task 3 twice, timed 25 minutes each', 'Writing studio')],
      prove: 'Task 3 x2 under time; model-answer comparison',
      vocab: 1560, grammar: ['g-conn'] },

    { w: 22, phase: 'B2', level: 'B2', title: 'Speaking cold starts & interaction',
      learn: ['Answer without preparation', 'Buy time: en fait, disons que, c\'est une bonne question', 'Bounce and interact (Task 2)', 'Defend a position under interruption'],
      materials: [PR('Speaking all three tasks back-to-back', 'Speaking studio'),
                  Y('French Speaking Practice for Beginners | 15-Minute Repeat After Me', 'dFrRfyMhH1k', 'fluency drill')],
      prove: 'Full speaking run 12 minutes, recorded, self-scored against the rubric',
      vocab: 1640, grammar: [] },

    { w: 23, phase: 'B2', level: 'B2', title: 'Mock blitz I',
      learn: ['Exam order: listening → reading → writing → speaking', 'Stamina', 'Error-type repair only'],
      materials: [PR('Full mock, exact timing', 'Tests tab → Full mock')],
      prove: 'Full mock — NCLC per skill, weak points, next 7 days re-weighted',
      vocab: 1700, grammar: [] },

    { w: 24, phase: 'B2', level: 'B2', title: 'Mock blitz II — the weakest skill gets 50%',
      learn: ['Weakest skill 50% of time', 'Top 3 error tags', 'Two mocks at target = book the exam'],
      materials: [PR('Second full mock', 'Tests tab'), PR('Targeted drills on the weakest skill', 'Dashboard auto-weights it')],
      prove: 'Second full mock — two at target unlocks the booking recommendation',
      vocab: 1760, grammar: [] },

    /* ---------- MOCK & TAPER ---------- */
    { w: 25, phase: 'MOCK', level: 'B2+', title: 'Peak: light review, templates, logistics',
      learn: ['Templates and connectors only', 'Keyboard accents (é è ê ç)', 'Exam-day logistics: ID, centre, timing'],
      materials: [PR('Light review + final rehearsal', 'Flashcards, writing templates'),
                  LNK('FEI candidate handbook', 'https://www.france-education-international.fr', 'official')],
      prove: 'Final rehearsal — half mock + writing templates read aloud',
      vocab: 1800, grammar: [] },

    { w: 26, phase: 'MOCK', level: 'B2+', title: 'Taper & exam day',
      learn: ['Nothing new in the last three days', 'Sleep', 'Logistics and calm'],
      materials: [PR('Rest, then sit the exam', 'Bonne chance')],
      prove: 'Exam day. This is what the previous 25 weeks were for.',
      vocab: 1800, grammar: [] }
  ];

  /* --- the same five-phase map for "weeks" of any plan length --- */
  function phaseOfWeek(weekNum, totalWeeks) {
    const p = totalWeeks ? (weekNum - 1) / totalWeeks : (weekNum - 1) / 26;
    for (const ph of PHASES) if (p >= ph.from && p < ph.to) return ph;
    return PHASES[PHASES.length - 1];
  }

  /* --- the week's anchors (4 items) → same shape as v1, so the day engine can use them --- */
  WEEKS.forEach(w => {
    w.tasks = [
      w.materials[0] ? (w.materials[0].t + (w.materials[0].ty === 'video' ? ' — watch, then shadow' : '')) : 'Listening block with transcript',
      w.prove,
      w.learn[0] + (w.learn[1] ? ' · ' + w.learn[1] : ''),
      'Review your error log; add anything repeated'
    ];
  });

  window.CURRICULUM = { PHASES, WEEKS, phaseOfWeek };
})();
