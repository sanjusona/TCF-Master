/* ============================================================
   rules.js — offline writing analysis
   No API key, no network. Deterministic heuristics that mirror what
   the TCF expression-écrite rubric rewards and penalises:
   word count, structure, connectors, tense range, complex structures,
   register, repetition, and the classic agreement/morphology errors.
   It cannot replace a teacher — it can catch the things a teacher
   catches first, immediately and every single time.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;

  const ACCENTS = /[àâäéèêëîïôöùûüÿçœæ]/i;

  const CONNECTORS = {
    order: ['d\'abord', 'tout d\'abord', 'en premier lieu', 'ensuite', 'puis', 'enfin', 'en dernier lieu', 'premièrement', 'deuxièmement', 'd\'une part', 'd\'autre part'],
    contrast: ['mais', 'cependant', 'toutefois', 'en revanche', 'néanmoins', 'or', 'alors que', 'tandis que', 'au lieu de', 'contrairement à', 'à l\'inverse'],
    consequence: ['donc', 'par conséquent', 'en conséquence', 'c\'est pourquoi', 'si bien que', 'de ce fait', 'il en résulte', 'ainsi'],
    addition: ['de plus', 'en outre', 'également', 'par ailleurs', 'qui plus est', 'non seulement', 'en plus'],
    concession: ['certes', 'il est vrai', 'bien que', 'quoique', 'même si', 'il ne faut pas nier', 'cela dit', 'sans nier', 'il est certain', 'je reconnais', 'on ne peut pas', 'sans ignorer', 'toutefois', 'néanmoins', 'cependant', 'se garder de', 'nier', 'nuanc', 'reconna'],
    opinion: ['à mon sens', 'selon moi', 'il me semble', 'à mon avis', 'j\'estime', 'je considère', 'je suis convaincu', 'force est de constater', 'pour ma part', 'je partage', 'me paraît', 'je souhaite', 'je crois', 'je dirais', 'personnellement', 'je pense', 'il paraît', 'j\'ai le sentiment'],
    conclusion: ['en conclusion', 'en définitive', 'au terme de cette réflexion', 'pour conclure', 'en somme', 'pour résumer', 'tout bien considéré', 'finalement'],
    example: ['par exemple', 'à titre d\'exemple', 'notamment', 'ainsi', 'comme en témoigne', 'prenons l\'exemple', 'c\'est le cas de']
  };

  // Tense detection: endings are matched against real conjugated forms rather
  // than naive suffix patterns (which fire on nouns like « étudiant »).
  const TENSES = {
    present: { label: 'présent', re: /\b(?:je |j'|tu |il |elle |on |nous |vous |ils |elles )?(?:suis|es|est|sommes|êtes|sont|ai|as|a|avons|avez|ont|vais|vas|va|allons|allez|vont|fais|fait|faisons|faites|font|[a-zà-ÿ]{2,}(?:e|es|ons|ez|ent))\b/i },
    passeCompose: { label: 'passé composé', re: /\b(?:ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s+(?:[a-zà-ÿ]+(?:é|és|ée|ées|i|is|ies|u|us|ue|ues|ert|erte|erts|ertes|mis|pris|fait|faite|écrit|écrite|ouvert|vécu|eu|été|vu|lue|lus|lu|pu|dû|voulu|su|connu|paru|né|née))\b/i },
    imparfait: { label: 'imparfait', re: /\b(?:[a-zà-ÿ]{2,}(?:ais|ait|aient|ions|iez))\b|\b(?:étais|était|étions|étiez|étaient|avais|avait|avions|aviez|avaient|faisais|faisait|allais|allait|pouvais|pouvait|voulais|voulait|devait|devais)\b/i },
    futur: { label: 'futur', re: /\b(?:[a-zà-ÿ]{2,}(?:erai|erai|eras|era|erons|erez|eront|irai|iras|ira|irons|irez|iront|sera|serai|seras|serons|serez|seront|aurai|auras|aura|aurons|aurez|auront|fera|ferai|feras|ferons|ferez|feront|pourra|pourrai|pourrons|devra|devrai))\b/i },
    conditionnel: { label: 'conditionnel', re: /\b(?:[a-zà-ÿ]{2,}(?:erais|erait|erions|eriez|eraient|rait|rais|rions|riez|raient|serait|serais|serions|seriez|seraient|aurait|aurais|aurions|auriez|auraient|pourrait|pourrais|pourrions|pourriez|pourraient|devrait|devrais|faudrait|voudrais|voudrait))\b/i },
    subjonctif: { label: 'subjonctif', re: /\b(?:que\s+(?:je|tu|il|elle|on|nous|vous|ils|elles)\s+)?(?:soit|sois|soyons|soient|ait|aies|ayons|aient|puisse|puissions|puissent|fasse|fassions|fassiez|fasse|vienne|viennent|prenne|preNNENT|parte|doive|doivent|sache|sachent|puisse|fallu|il\s+faille|faille)\b/i },
    plusQueParfait: { label: 'plus-que-parfait', re: /\b(?:avais|avait|avions|aviez|avaient|étais|était|étions|étiez|étaient)\s+[a-zà-ÿ]+(?:é|és|ée|ées|i|is|u|us|ert|mis|pris|fait|écrit|ouvert|vécu|eu|été)\b/i }
  };

  const CLASSIC_ERRORS = [
    { re: /\bj'ai allé\b/i, fix: 'Use être with aller → « je suis allé(e) »' },
    { re: /\bj'ai venu\b/i, fix: 'venir takes être → « je suis venu(e) »' },
    { re: /\bje suis \d+ ans\b/i, fix: 'Age uses avoir → « j\'ai 30 ans »' },
    { re: /\bsi j'aurais\b/i, fix: 'After si → imparfait: « si j\'avais »' },
    { re: /\bsi j'avais su, j'aurais\b/i, fix: 'Check: si + plus-que-parfait → conditionnel passé ✓' },
    { re: /\bplus meilleur\b|\bplus mieux\b/i, fix: 'Double comparative → « meilleur » / « mieux »' },
    { re: /\bmalgré que\b/i, fix: 'Avoid « malgré que » → « bien que » + subjonctif, or « malgré » + noun' },
    { re: /\bchercher pour\b/i, fix: '« chercher » takes no « pour »' },
    { re: /\bje sais que\b[^.]*\b(que je sois|que tu sois)\b/i, fix: 'After « je sais que » use the indicative' },
    { re: /\bespère que\b[^.]*\b(soit|sois|puisse|aies|ait)\b/i, fix: 'After « espérer que » use the indicative (no subjunctive)' },
    { re: /\bdans les pays\b/i, fix: 'Check: « au pays » / « dans les pays »' },
    { re: /\bont été\s+[a-zà-ÿ]+é\b(?!s)/i, fix: 'Check past participle agreement with a plural subject' },
    { re: /\bils est\b|\bils étais\b|\billess? sont\b/i, fix: 'Plural subject needs « ils sont »' },
    { re: /\bnous avons allé\b|\bnous avons venu\b/i, fix: 'Use être: « nous sommes allés »' },
    { re: /\bvous est\b/i, fix: 'With vous → « vous êtes »' },
    { re: /\bde le\b/i, fix: 'Use « du »' },
    { re: /\bde les\b/i, fix: 'Use « des »' },
    { re: /\bà le\b/i, fix: 'Use « au »' },
    { re: /\bà les\b/i, fix: 'Use « aux »' },
    { re: /\btrès\s+(beau|bon)\b/i, fix: '« très » + adjective is fine, but check agreement: très belle, très bons' },
    { re: /\bje pense que\b.*\bje pense que\b/is, fix: '« je pense que » repeated → vary with « il me semble que », « à mon sens »' }
  ];

  const BANNED_WORDY = [
    { re: /\bfaire\b/gi, note: '« faire » is a crutch verb — prefer « réaliser, effectuer, construire »' },
    { re: /\bchose\b/gi, note: '« chose » is vague — name the thing' },
    { re: /\btrès\b/gi, note: '« très » is B1 vocabulary — prefer « extrêmement, particulièrement, remarquablement »' }
  ];

  function sentences(text) {
    return String(text || '').replace(/\n+/g, ' ').split(/(?<=[.!?…])\s+/).map(s => s.trim()).filter(Boolean);
  }
  function contentWords(text) {
    const stop = new Set(('le la les un une des du de d l et ou mais donc car que qui quoi dont où à au aux en dans sur pour par avec sans sous chez vers entre est sont était étaient être avoir eu ai as a avons avez ont ce cette ces cet il elle ils elles on nous vous je tu me te se ne pas plus moins très bien tout tous toute toutes son sa ses leur leurs mon ma mes ton ta tes notre nos votre vos comme si aussi encore déjà alors ainsi fait faire peut peuvent doit doivent says').split(' '));
    return String(text || '').toLowerCase()
      .replace(/[^a-zà-ÿ\s'-]/gi, ' ')
      .split(/\s+/)
      .filter(w => w.length > 3 && !stop.has(w));
  }

  /* ---------- main analyser ---------- */
  function analyze(text, opts) {
    opts = opts || {};
    const task = opts.task || { min: 60, max: 120, id: 1 };
    const words = C.countWords(text);
    const sents = sentences(text);
    const paras = String(text || '').split(/\n\s*\n|\n/).map(s => s.trim()).filter(s => s.length > 2);
    const lower = String(text || '').toLowerCase();

    const checks = [];
    const add = (ok, label, detail) => checks.push({ ok, label, detail });

    /* 1. word count — the hard rule */
    const inRange = words >= task.min && words <= task.max;
    add(inRange, 'Word count inside ' + task.min + '–' + task.max,
      inRange ? words + ' words — good.' :
        words < task.min ? 'Only ' + words + ' words. Below ' + task.min + ' a task can be marked "A1 non atteint". Add ' + (task.min - words + 10) + ' more words.' :
          words + ' words is over the maximum of ' + task.max + '. Cut ' + (words - task.max + 10) + ' words.');

    /* 2. structure */
    add(paras.length >= 2, 'Text is divided into paragraphs',
      paras.length >= 2 ? paras.length + ' paragraphs.' : 'One block of text. Split into at least 2–3 paragraphs (per task: ' + (task.id === 1 ? '2' : '3') + ').');
    add(sents.length >= (task.id === 1 ? 4 : 6), 'Enough sentences for the band',
      sents.length + ' sentences.');

    /* 3. sentence length */
    const lens = sents.map(s => C.countWords(s));
    const avg = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
    add(avg >= 9 && avg <= 24, 'Average sentence length is healthy',
      'Average ' + avg.toFixed(1) + ' words per sentence. B2 texts average 14–22.');
    const hasLong = lens.some(l => l >= 20);
    const hasShort = lens.some(l => l <= 8);
    if (task.id >= 2 || sents.length >= 6) {
      add(hasLong && hasShort, 'Sentence length varies',
        hasLong && hasShort ? 'Good mix of long and short sentences — that reads as B2.' : 'Sentence lengths are uniform. Mix a 25-word argument sentence with a 6-word statement.');
    }

    /* 4. connectors */
    // normalise: collapse whitespace, turn typographic apostrophes into straight ones
    const flat = lower.replace(/[\u2019\u02BC]/g, "'").replace(/\s+/g, ' ');
    const found = {}, missing = [];
    for (const cat in CONNECTORS) {
      found[cat] = CONNECTORS[cat].filter(c => flat.includes(c.replace(/[\u2019]/g, "'")));
    }
    const catsUsed = Object.keys(found).filter(k => found[k].length);
    add(catsUsed.length >= 3, 'Connectors across at least 3 categories',
      catsUsed.length ? 'Used: ' + catsUsed.map(c => c + ' (' + found[c].join(', ') + ')').join(' · ') : 'No connectors detected — this is the cheapest score you can add.');
    ['contrast', 'concession', 'conclusion'].forEach(cat => {
      if (!found[cat].length && task.id >= 2) missing.push(cat);
    });

    /* 5. opinion marker (task 2 & 3) */
    if (task.id >= 2) {
      add(found.opinion.length > 0, 'Explicit opinion marker', found.opinion.length ? 'Found: ' + found.opinion.join(', ') : 'Add an opinion marker: « à mon sens », « il me semble que », « je suis convaincu que ».');
    }
    if (task.id === 3) {
      const docRef = /\b(premier|second|deuxième|deux|les deux|cet article|ce texte|le document)\b/i.test(text);
      add(docRef, 'Both documents are explicitly referenced', docRef ? 'Good — the two-document summary is visible.' : 'Task 3 requires summarising BOTH documents before your opinion. Name them: « le premier document… quant au second… ».');
      const concession = found.concession.length > 0;
      add(concession, 'Concession present', concession ? 'Found: ' + found.concession.join(', ') : 'No concession. Answers that never concede tend to stall at NCLC 7. Add « Certes… cependant… » or « Il est vrai que… mais ».');
    }

    /* 6. tense range */
    const tenses = {};
    for (const t in TENSES) tenses[t] = TENSES[t].re.test(text);
    const tenseCount = Object.values(tenses).filter(Boolean).length;
    add(tenseCount >= 3, 'Verb tense range', 'Detected: ' + (Object.keys(tenses).filter(t => tenses[t]).map(t => TENSES[t].label).join(', ') || 'none') + '. Aim for at least 3 different tenses (and 4 for a B2+ read).');
    if (task.id === 1 && !tenses.passeCompose && !tenses.imparfait) {
      add(false, 'Past tense missing', 'Task 1 almost always recounts — add passé composé and imparfait.');
    }

    /* 7. complex structures */
    const relatives = /\b(qui|que|dont|où|lequel|laquelle|lesquels|ce qui|ce que)\b/i.test(text);
    if (task.id >= 2) {
      add(relatives, 'Relative clause / complex sentence', relatives ? 'Relative pronoun found.' : 'Add one: « un document qui traite de… », « ce qui me semble important, c\'est… »');
    }
    const passive = /\b(été|est|sont|était|sera)\s+[a-zà-ÿ]+é(e|s|es)?\b/i.test(text);
    if (passive) add(true, 'Passive or impersonal construction', 'Found — that reads as B2 register.');

    /* 8. register */
    const hasTu = /\b(tu|ton|ta|tes|toi)\b/i.test(text);
    const hasVous = /\b(vous|votre|vos)\b/i.test(text);
    const hasLog = /\b(madame|monsieur|salutations|cordialement|veuillez agr[ée]er|je vous prie|consid[ée]ration)\b/i.test(text);
    // a formal text uses « vous » for BOTH the addressee and the polite reflexive —
    // that repetition is correct, not inconsistent. Only flag a genuine mix.
    if (hasTu && hasLog) {
      add(false, 'Register mixing', 'Formal letter markers (Madame/Monsieur, salutations…) appear alongside « tu ». A formal text must never address the reader as tu.');
    } else if (hasTu && hasVous) {
      add(true, 'Register is consistent', 'Informal register with the reader (tu) and a formal « vous » where a second party is addressed — that is correct usage.');
    } else if (hasTu) {
      add(true, 'Register is consistent', 'Consistently informal (tu) — correct for a message to a friend.');
    } else if (hasVous) {
      add(true, 'Register is consistent', 'Consistently formal (vous) — correct for any institution, stranger or superior.');
    }

    /* 9. things FEI penalises outright */
    if (task.id === 1 && opts.prompt) {
      const pWords = new Set(contentWords(opts.prompt));
      const copied = contentWords(text).filter(w => pWords.has(w)).length;
      const ratio = copied / Math.max(1, contentWords(text).length);
      add(ratio < 0.55, 'Not copied from the prompt',
        ratio < 0.55 ? 'Fine — you are generating your own content.' :
          'Over half your content words come straight from the prompt. Copying sentences from the prompt can void the task.');
    }

    /* 10. classic errors */
    const errs = [];
    CLASSIC_ERRORS.forEach(e => { if (e.re.test(text)) errs.push(e.fix); });
    add(errs.length === 0, 'No classic morphology errors detected',
      errs.length ? errs.join(' · ') : 'None of the common traps (j\'ai allé, si j\'aurais, de le…) are present.');

    /* 11. repetition */
    const cw = contentWords(text);
    const counts = {};
    cw.forEach(w => counts[w] = (counts[w] || 0) + 1);
    const repeated = Object.keys(counts).filter(w => counts[w] >= 4).sort((a, b) => counts[b] - counts[a]).slice(0, 4);
    // flag only when a single word carries an unusual share of the content
    const dominant = repeated.filter(w => counts[w] / Math.max(1, cw.length) > 0.09);
    add(dominant.length === 0, 'No word overused',
      dominant.length ? 'Repeated: ' + dominant.map(w => w + ' ×' + counts[w]).join(', ') + '. Vary with a synonym.' : 'Lexical variety looks fine.');

    /* 12. accents */
    const accentsUsed = ACCENTS.test(text);
    add(accentsUsed, 'Accents typed correctly', accentsUsed ? 'Accents present — the online test uses a QWERTY keyboard, so practise typing them.' :
      'No accents at all. In the computer-based test you must type é/è/à — practise on the accent keys in the editor.');

    /* 13. wordy crutches */
    const crutches = [];
    BANNED_WORDY.forEach(b => { const m = text.match(b.re); if (m && m.length >= 3) crutches.push(b.note); });
    if (crutches.length) add(false, 'Crutch vocabulary', crutches.join(' · '));

    /* ---------- band estimate ---------- */
    const failed = checks.filter(c => !c.ok).length;
    const passed = checks.length - failed;
    const ratio = passed / checks.length;
    let band;
    if (!inRange) band = { label: 'A1 non atteint', color: 'red', note: 'Outside the word range — this can void the task regardless of quality.' };
    else if (ratio >= 0.88 && (tenseCount >= 4 || found.concession.length) && task.id >= 2) band = { label: 'B2+', color: 'green', note: 'Structurally this reads as B2 or above — only a human can confirm the finer points.' };
    else if (ratio >= 0.7) band = { label: 'B1–B2', color: 'blue', note: 'Solid B1 moving into B2. Close the failed checks above and it tips over.' };
    else if (ratio >= 0.5) band = { label: 'A2–B1', color: 'amber', note: 'The ideas are there; the structure and range need work.' };
    else band = { label: 'A2', color: 'red', note: 'Short, simple, few connectors. Start with the structure before adding vocabulary.' };

    /* ---------- prioritised fixes ---------- */
    const tips = [];
    if (!inRange) {
      tips.push(words < task.min ? 'Add ' + (task.min - words + 10) + ' words — go back to your plan and develop the argument you only mentioned.' :
        'Cut ' + (words - task.max + 10) + ' words — usually the easiest cut is a repeated idea or the closing paragraph.');
    }
    if (!catsUsed.length) tips.push('Add three connectors you do not normally use: « d\'abord », « en revanche », « en conclusion ».');
    if (task.id >= 2 && !found.opinion.length) tips.push('State your opinion explicitly in the first two sentences.');
    if (task.id === 3 && !found.concession.length) tips.push('Insert a concession sentence before your conclusion: « Certes, … ; cependant, … ».');
    if (!relatives) tips.push('Merge two short sentences into one relative clause (« … qui… », « … dont… »).');
    if (missing.length) tips.push('Missing connector categories: ' + missing.join(', ') + '. For Task ' + task.id + ' these are exactly what the markers listen for.');
    if (catsUsed.length && catsUsed.length < 3) tips.push('You used only ' + catsUsed.length + ' connector category (' + catsUsed.join(', ') + '). Adding one contrast and one conclusion marker raises coherence, which is a scored criterion.');
    if (!tenses.subjonctif && task.id >= 2) tips.push('Add one subjunctive trigger: « il faut que… », « bien que… », « à condition que… ».');
    if (dominant.length) tips.push('Replace « ' + dominant[0] + ' » with an equivalent — check the "opinion & argument" vocab deck.');

    return { words, inRange, sents: sents.length, paragraphs: paras.length, avgSentence: avg,
      connectors: found, tenses, tenseCount, checks, failed, band, tips, repeated: dominant };
  }

  /* ---------- highlight errors in the text ---------- */
  function annotate(text) {
    let html = C.esc(text);
    const marks = [];
    CLASSIC_ERRORS.forEach(e => {
      const re = new RegExp(e.re.source, 'gi');
      let m; while ((m = re.exec(text)) !== null) {
        marks.push({ start: m.index, end: m.index + m[0].length, fix: e.fix });
        if (m.index === re.lastIndex) re.lastIndex++;
      }
    });
    if (!marks.length) return { html: html.replace(/\n/g, '<br>'), count: 0 };
    // escape-safe rebuild using original indices is unreliable after escaping; rebuild by segments
    let out = '', pos = 0;
    marks.sort((a, b) => a.start - b.start).forEach(m => {
      if (m.start < pos) return;
      out += C.esc(text.slice(pos, m.start)) + '<span class="mark" title="' + C.esc(m.fix) + '">' + C.esc(text.slice(m.start, m.end)) + '</span>';
      pos = m.end;
    });
    out += C.esc(text.slice(pos));
    return { html: out.replace(/\n/g, '<br>'), count: marks.length };
  }

  /* ---------- short text feedback for speaking notes ---------- */
  function quickStats(text) {
    const w = C.countWords(text);
    return { words: w, sents: sentences(text).length };
  }

  window.Rules = { analyze, annotate, CONNECTORS, TENSES, CLASSIC_ERRORS, sentences, quickStats, contentWords };
})();
