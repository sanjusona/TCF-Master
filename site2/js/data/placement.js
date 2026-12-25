/* ============================================================
   data/placement.js — the onboarding placement quiz (POC p20)
   10 items, easy → hard, one point each. Result maps to a CEFR level
   used for the hours maths. It is a placement, not a score.
   ============================================================ */
(function () {
  'use strict';

  const ITEMS = [
    { q: '« Bonjour » means…', opts: ['Hello', 'Goodbye', 'Please', 'Thank you'], a: 0, level: 'A1' },
    { q: '« Je m\'appelle Ana » means…', opts: ['My name is Ana', 'I live in Ana', 'I work with Ana', 'Ana is my sister'], a: 0, level: 'A1' },
    { q: 'Which is correct?', opts: ['Je suis étudiant', 'Je suis étudianté', 'Je être étudiant', 'Moi suis étudiant'], a: 0, level: 'A1' },
    { q: '« Hier, j\'ai mangé au restaurant » — the action happened…', opts: ['yesterday', 'tomorrow', 'now', 'every day'], a: 0, level: 'A2' },
    { q: 'Choose the right form: « Elle est ___ au marché. »', opts: ['allée', 'allé', 'allés', 'aller'], a: 0, level: 'A2' },
    { q: '« Il faut que tu ___ ce document. »', opts: ['lises', 'lis', 'lira', 'lisais'], a: 0, level: 'B1' },
    { q: '« Si j\'avais le temps, je ___ plus souvent. »', opts: ['voyagerais', 'voyagerai', 'voyage', 'voyagé'], a: 0, level: 'B1' },
    { q: '« Les chiffres progressent, ___ certaines régions restent en retard. »', opts: ['cependant', 'donc', 'en effet', 'd\'ailleurs'], a: 0, level: 'B2' },
    { q: '« Loin de diviser les familles, le télétravail leur a rendu des heures communes. » The author…', opts: ['reverses an expectation', 'agrees with the critics', 'describes a law', 'gives no opinion'], a: 0, level: 'B2' },
    { q: 'Which sentence is most formal?', opts: ['Pourriez-vous me transmettre le document ?', 'Tu peux me passer le document ?', 'Donne-moi le document.', 'Le document, stp.'], a: 0, level: 'C1' }
  ];

  const LEVELS = [
    { min: 9, level: 'C1', label: 'C1 — you already have the language. You need exam technique only.' },
    { min: 7, level: 'B2', label: 'B2 — comfortable. Four to eight weeks of exam work can be enough.' },
    { min: 5, level: 'B1', label: 'B1 — you can hold a conversation. You need precision and exam tasks.' },
    { min: 3, level: 'A2', label: 'A2 — you can handle simple situations. The foundation is there but thin.' },
    { min: 1, level: 'A1', label: 'A1 — you have met French before. Start with the on-ramp and go fast.' },
    { min: 0, level: 'A0', label: 'A0 — you are starting from zero. That is fine, and it is the honest starting point.' }
  ];

  function result(score) {
    const row = LEVELS.find(l => score >= l.min) || LEVELS[LEVELS.length - 1];
    return { score, level: row.level, label: row.label };
  }

  window.DATA_PLACEMENT = { ITEMS, LEVELS, result };
})();
