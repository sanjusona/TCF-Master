/* ============================================================
   data/quiz.js — the daily quiz bank (original items, TCF-shaped)
   Every item is tagged: skill, level, theme, trap.
   Original practice items only — no FEI papers are copied.
   ============================================================ */
(function () {
  'use strict';

  const Q = (skill, level, theme, trap, q, opts, a, why) => ({ skill, level, theme, trap, q, opts, a, why });

  const ITEMS = [
    /* ---------- listening ---------- */
    Q('listening', 'A1', 'daily life', 'numbers', 'Vous entendez : « Le train part à dix-sept heures trente. » À quelle heure part le train ?',
      ['17 h 30', '7 h 30', '10 h 30', '17 h 13'], 0, 'dix-sept heures trente = 17:30. The 24-hour clock is tested constantly.'),
    Q('listening', 'A1', 'daily life', 'numbers', 'Vous entendez : « Ça fait douze euros cinquante. » Combien devez-vous payer ?',
      ['12,50 €', '2,50 €', '20,50 €', '12,15 €'], 0, 'douze euros cinquante = 12,50 €. « cinquante » is 50, not 15.'),
    Q('listening', 'A1', 'family', 'negation', 'Vous entendez : « Je n\'ai pas d\'enfants, mais j\'ai un chien. » Que comprenez-vous ?',
      ['Il a un chien et pas d\'enfants', 'Il a des enfants et un chien', 'Il n\'a ni chien ni enfants', 'Il a deux chiens'], 0, 'The negation « ne… pas » removes the children; the dog is real.'),
    Q('listening', 'A2', 'work', 'time marker', 'Vous entendez : « Avant, je travaillais à Lyon. Maintenant, je travaille à Montréal. » Où travaille-t-il aujourd\'hui ?',
      ['À Montréal', 'À Lyon', 'Dans les deux villes', 'Il ne travaille plus'], 0, '« Maintenant » = now. « Avant » is the past — a classic trap.'),
    Q('listening', 'A2', 'transport', 'detail', 'Vous entendez : « Le magasin est fermé le lundi, mais ouvert le dimanche. » Quand est-il fermé ?',
      ['Le lundi', 'Le dimanche', 'Tous les jours', 'Le samedi'], 0, '« fermé le lundi » = closed on Mondays. The contrast with dimanche is the distractor.'),
    Q('listening', 'A2', 'health', 'numbers', 'Vous entendez : « Prenez un comprimé trois fois par jour, après les repas. » Combien de comprimés par jour ?',
      ['Trois', 'Un', 'Deux', 'Quatre'], 0, 'trois fois par jour = three times a day.'),
    Q('listening', 'B1', 'work', 'distractor word', 'Vous entendez : « La réunion a été reportée à jeudi, mais le rapport est déjà prêt. » Qu\'est-ce qui est déjà prêt ?',
      ['Le rapport', 'La réunion', 'Jeudi', 'Le rapport et la réunion'], 0, 'The audio mentions both; only « le rapport » is « déjà prêt ».'),
    Q('listening', 'B1', 'daily life', 'negation', 'Vous entendez : « Je ne pense pas que ce soit une bonne idée de partir si tard. » Quelle est son opinion ?',
      ['Il vaut mieux ne pas partir si tard', 'Il veut partir si tard', 'Il pense que c\'est une excellente idée', 'Il ne sait pas l\'heure'], 0, '« Je ne pense pas que ce soit… » = a negative opinion expressed politely.'),
    Q('listening', 'B1', 'housing', 'numbers', 'Vous entendez : « Le loyer est de neuf cents dollars, charges comprises. » Que comprend le loyer ?',
      ['Les charges', 'Rien de plus', 'Le parking seulement', 'L\'électricité en plus'], 0, '« charges comprises » = bills included.'),
    Q('listening', 'B2', 'society', 'inference', 'Vous entendez : « On nous promet une réforme depuis dix ans ; le problème, c\'est que chaque gouvernement la reporte. » Quel est le ton ?',
      ['Critique', 'Enthousiaste', 'Neutre', 'Reconnaissant'], 0, '« On nous promet… depuis dix ans » + « le problème » = criticism.'),

    /* ---------- reading ---------- */
    Q('reading', 'A1', 'housing', 'evidence', 'Texte : « Appartement 45 m², troisième étage, libre le 1er septembre, 780 € charges comprises. » Que signifie « charges comprises » ?',
      ['Elles sont déjà dans le loyer', 'Elles sont payées en plus', 'Elles sont remboursées', 'Elles ne sont pas précisées'], 0, 'The evidence is in « comprises » — included in the rent.'),
    Q('reading', 'A1', 'daily life', 'detail', 'Texte : « La piscine est ouverte du mardi au dimanche, de 8 h à 20 h. Fermée le lundi. » Quand est-elle fermée ?',
      ['Le lundi', 'Le mardi', 'Le dimanche', 'À 20 h'], 0, '« Fermée le lundi » is the only closed day.'),
    Q('reading', 'A2', 'work', 'detail', 'Texte : « Nous cherchons un employé sérieux, disponible le week-end. Aucune expérience n\'est exigée. » Que faut-il pour ce poste ?',
      ['Être disponible le week-end', 'Trois ans d\'expérience', 'Parler deux langues', 'Avoir un diplôme universitaire'], 0, '« Aucune expérience n\'est exigée » = no experience needed; the weekend is required.'),
    Q('reading', 'A2', 'health', 'inference', 'Texte : « En raison d\'une grève, les urgences sont fermées cette nuit. Adressez-vous à l\'hôpital de la ville. » Pourquoi les urgences sont-elles fermées ?',
      ['À cause d\'une grève', 'Par manque de personnel', 'À cause de la nuit', 'Parce que l\'hôpital est plein'], 0, '« En raison d\'une grève » = because of a strike.'),
    Q('reading', 'B1', 'education', 'main idea', 'Texte : « Les cours du soir attirent de plus en plus d\'adultes : ils sont gratuits et se donnent après le travail. » Quelle est l\'idée principale ?',
      ['Les cours du soir séduisent les adultes', 'Les cours du soir sont trop chers', 'Les adultes refusent de se former', 'Les cours ont lieu le matin'], 0, 'The first clause carries the main point; the rest explains why.'),
    Q('reading', 'B1', 'society', 'overstatement', 'Texte : « Le stationnement est devenu si coûteux que certains employés renoncent à venir en voiture. » Que peut-on dire ?',
      ['Le coût du stationnement décourage certains employés', 'Tous les employés ont vendu leur voiture', 'Le stationnement est gratuit', 'Les employés ne travaillent plus'], 0, '« certains » is not « tous » — the classic overstatement distractor.'),
    Q('reading', 'B1', 'technology', 'evidence', 'Texte : « L\'application ne remplace pas le guichet : elle permet seulement de prendre rendez-vous plus vite. » Que permet l\'application ?',
      ['Prendre rendez-vous plus vite', 'Remplacer le guichet', 'Payer les factures', 'Supprimer les rendez-vous'], 0, '« seulement » narrows the claim: it is faster booking, nothing more.'),
    Q('reading', 'B2', 'environment', 'inference', 'Texte : « Si la ville a réduit ses déchets de 15 %, c\'est moins grâce au tri qu\'à la hausse de la taxe. » Qu\'est-ce qui explique surtout la baisse ?',
      ['La hausse de la taxe', 'Le tri des habitants', 'Une nouvelle loi européenne', 'La baisse de la population'], 0, '« moins grâce à… qu\'à… » puts the tax above sorting.'),
    Q('reading', 'B2', 'society', 'main idea', 'Texte : « Loin de diviser les familles, le télétravail leur a rendu des heures communes — au prix d\'un logement repensé. » Quelle est la thèse ?',
      ['Le télétravail a rapproché les familles, à certaines conditions', 'Le télétravail détruit les familles', 'Le logement est devenu plus grand', 'Les familles refusent le télétravail'], 0, '« Loin de… » announces a concession: the negative expectation is reversed.'),
    Q('reading', 'B2', 'work', 'evidence', 'Texte : « On nous annonce une pénurie d\'ingénieurs alors que, dans le même temps, des diplômés attendent des mois avant leur premier contrat. » Que souligne l\'auteur ?',
      ['Une contradiction entre pénurie et attente d\'emploi', 'Une pénurie d\'ingénieurs sans nuance', 'Que les diplômés refusent le travail', 'Que les ingénieurs sont trop payés'], 0, '« alors que, dans le même temps » marks the contradiction.'),

    /* ---------- grammar / vocab ---------- */
    Q('grammar', 'A1', 'grammar', 'articles', 'Complétez : « Je voudrais ___ café, s\'il vous plaît. »',
      ['un', 'une', 'des', 'le'], 0, '« café » is masculine singular: un café.'),
    Q('grammar', 'A1', 'grammar', 'gender', 'Quel article ? « ___ maison est grande. »',
      ['La', 'Le', 'Un', 'Les'], 0, '« maison » is feminine: la maison.'),
    Q('grammar', 'A1', 'grammar', 'present tense', '« Je ___ étudiant. »',
      ['suis', 'ai', 'es', 'est'], 0, 'être → je suis. Age uses avoir, but you say « je suis étudiant ».'),
    Q('grammar', 'A2', 'grammar', 'passé composé', '« Hier, j\'___ mangé au restaurant. »',
      ['ai', 'suis', 'as', 'est'], 0, 'manger takes avoir: j\'ai mangé.'),
    Q('grammar', 'A2', 'grammar', 'être verbs', '« Elle est ___ au marché. »',
      ['allée', 'allé', 'allés', 'allées'], 0, 'être + movement verb agrees with the subject: elle est allée.'),
    Q('grammar', 'A2', 'grammar', 'imparfait', '« Quand j\'étais petit, je ___ au parc chaque été. »',
      ['allais', 'suis allé', 'irai', 'allant'], 0, 'Habit in the past → imparfait: je allais → j\'allais.'),
    Q('grammar', 'A2', 'grammar', 'pronouns', '« Je ___ parle tous les jours. » (à mon frère)',
      ['lui', 'le', 'la', 'leur'], 0, 'à mon frère (masculine singular, indirect) → lui.'),
    Q('grammar', 'B1', 'grammar', 'futur proche', '« Demain, je ___ réviser. »',
      ['vais', 'aller', 'irai', 'vas'], 0, 'Futur proche = aller + infinitive: je vais réviser.'),
    Q('grammar', 'B1', 'grammar', 'conditional', '« Si j\'avais le temps, je ___ plus souvent. »',
      ['voyagerais', 'voyagerai', 'voyage', 'voyagé'], 0, 'si + imparfait → conditionnel présent.'),
    Q('grammar', 'B1', 'grammar', 'subjunctive', '« Il faut que tu ___ ce document. »',
      ['lises', 'lis', 'lira', 'lisais'], 0, 'il faut que + subjonctif: que tu lises.'),
    Q('grammar', 'B1', 'grammar', 'connectors', '« ___ il pleuvait, nous sommes sortis. »',
      ['Bien que', 'Parce que', 'Ensuite', 'Puisque'], 0, 'The sentence needs a concessive: « Bien que » (although). Note it normally takes the subjunctive in careful writing — « bien qu\'il plût ».'),
    Q('grammar', 'B2', 'grammar', 'concession', '« Les chiffres progressent, ___ certaines régions restent en retard. »',
      ['cependant', 'donc', 'en effet', 'd\'ailleurs'], 0, 'The contrast requires a concessive connector: cependant.'),
    Q('grammar', 'B2', 'grammar', 'passive', '« Le projet ___ par le ministère. »',
      ['a été approuvé', 'est approuver', 'approuve', 'a approuvé'], 0, 'Passive: a été approuvé (was approved).'),
    Q('vocab', 'A1', 'vocabulary', 'false friend', 'Que veut dire « librairie » ?',
      ['Une boutique de livres', 'Une bibliothèque', 'Un journal', 'Une pharmacie'], 0, 'A false friend: librairie = bookshop; bibliothèque = library.'),
    Q('vocab', 'A2', 'vocabulary', 'false friend', 'Que veut dire « attendre » ?',
      ['To wait', 'To hear', 'To understand', 'To park'], 0, 'attendre = to wait. écouter = to listen; entendre = to hear.'),
    Q('vocab', 'B1', 'vocabulary', 'precision', 'Quel mot complète : « Le gouvernement a ___ une nouvelle loi sur le télétravail. »',
      ['adopté', 'adapté', 'adonné', 'acheté'], 0, 'adopter une loi = to pass a law.'),
    Q('vocab', 'B2', 'vocabulary', 'precision', '« Les inégalités se sont ___ ces dix dernières années. »',
      ['creusées', 'élargies', 'augmentées', 'renforcées'], 0, '« les inégalités se creusent » is the fixed expression: se sont creusées.'),
    Q('vocab', 'B1', 'vocabulary', 'connectors', 'Quel connecteur exprime la conséquence ?',
      ['par conséquent', 'par ailleurs', 'en revanche', 'd\'une part'], 0, 'par conséquent = consequently (consequence). par ailleurs = additionally.'),
    Q('vocab', 'A2', 'vocabulary', 'numbers', '« Le train de 18 h 45 arrive à 21 h 10. » Cela arrive à quelle heure ?',
      ['21 h 10', '18 h 45', '8 h 45', '20 h 10'], 0, '21 h 10. The 24-hour clock: 21 = 9 pm.')
  ];

  /* --- extra speaking-style drill prompts (used by the daily quiz when a speaking node is due) --- */
  const ORALS = [
    { q: 'Present yourself in 30 seconds: name, city, work/study, one plan.', level: 'A1' },
    { q: 'Ask three questions to a landlord about an apartment.', level: 'A2' },
    { q: 'Give your opinion: should everyone work from home? Two arguments + an example.', level: 'B1' },
    { q: 'Compare both sides: « Technology connects people » / « Technology isolates them ». Then your view.', level: 'B2' }
  ];

  /* ---- tag taxonomy for the mistake log ---- */
  const TAGS = {
    'numbers': 'Numbers, dates, prices',
    'negation': 'Negation (ne… pas)',
    'time marker': 'Time markers (avant / maintenant)',
    'detail': 'Detail questions',
    'distractor word': 'Distractor repeated from the audio',
    'inference': 'Inference / tone',
    'evidence': 'Evidence hunting in the text',
    'main idea': 'Main idea questions',
    'overstatement': 'Options that overstate the text',
    'articles': 'Articles le / la / un / du',
    'gender': 'Noun gender',
    'present tense': 'Present tense',
    'passé composé': 'Passé composé',
    'être verbs': 'Être verbs & agreement',
    'imparfait': 'Imparfait vs passé composé',
    'pronouns': 'Object pronouns',
    'futur proche': 'Futur proche',
    'conditional': 'Conditional & si-clauses',
    'subjunctive': 'Subjunctive triggers',
    'connectors': 'Connectors',
    'concession': 'Concession',
    'passive': 'Passive voice',
    'false friend': 'False friends',
    'precision': 'Precise vocabulary',
    'vocabulary': 'Vocabulary',
    'word count': 'Word count discipline'
  };

  window.DATA_QUIZ = { ITEMS, ORALS, TAGS };
})();
