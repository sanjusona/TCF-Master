/* ============================================================
   data/lessons.js — grammar & structure lessons
   Ordered the way the 26-week plan teaches them: what the writing and
   speaking rubrics actually reward. Each lesson: rule → examples →
   traps → 5 drills.
   ============================================================ */
window.DATA_LESSONS = [
  {
    id: 'g-present', n: 1, level: 'A1', title: 'Present tense: être, avoir, aller, faire + -er verbs',
    why: 'Everything else is built on these four verbs, and both speaking tasks start in the present.',
    rule: ['être: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont',
           'avoir: j\'ai, tu as, il a, nous avons, vous avez, ils ont',
           'aller: je vais, tu vas, il va, nous allons, vous allez, ils vont',
           'faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font',
           '-er verbs (parler): je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent'],
    examples: [{ fr: 'Je suis comptable et je travaille dans un cabinet.', en: 'I am an accountant and I work in a firm.' },
               { fr: 'Nous avons deux enfants et ils font du vélo.', en: 'We have two children and they ride bikes.' }],
    traps: ['« je suis 30 ans » ✗ → « j\'ai 30 ans » ✓ (age uses avoir)',
            '« il est» for a job: « il est ingénieur » (no article) vs « c\'est un ingénieur ».'],
    drills: [
      { q: 'Je ___ (avoir) deux frères.', a: 'ai' },
      { q: 'Nous ___ (aller) au marché le samedi.', a: 'allons' },
      { q: 'Ils ___ (faire) du sport le soir.', a: 'font' },
      { q: 'Elle ___ (être) médecin.', a: 'est' },
      { q: 'Vous ___ (parler) français ?', a: 'parlez' }
    ]
  },
  {
    id: 'g-questions', n: 2, level: 'A1', title: 'The three question forms — and why you need all three',
    why: 'Speaking Task 2 is scored on interaction. Using all three forms in one answer is the cheapest range signal in the exam.',
    rule: ['Intonation: « Tu viens ? » (rising tone, informal)',
           'Est-ce que: « Est-ce que tu viens ? » (neutral, safe everywhere)',
           'Inversion: « Viens-tu ? » / « Pourriez-vous me dire… ? » (formal — use with vous)',
           'Question words go first: où, quand, comment, pourquoi, combien, quel(le), qui, qu\'est-ce que'],
    examples: [{ fr: 'Est-ce que les cours sont inclus dans le tarif ?', en: 'Are the classes included in the price?' },
               { fr: 'Pourriez-vous me dire si une réservation est nécessaire ?', en: 'Could you tell me whether a booking is required?' }],
    traps: ['Inversion with a noun subject needs a pronoun: « Le cours est-il… ? » ✓ (not « Le cours est-t-il »)',
            '« Est-ce que » + inversion is never used — pick one.'],
    drills: [
      { q: 'Turn into inversion: « Est-ce que vous acceptez les cartes ? » → « Acceptez-___ les cartes ? »', a: 'vous' },
      { q: 'Ask "since when" formally: « Depuis ___ travaillez-vous ici ? »', a: 'quand' },
      { q: 'Formal question with conditional: « ___ me préciser les horaires ? » (pourriez)', a: 'pourriez-vous' },
      { q: 'Add the question word: « ___ coûte l\'abonnement mensuel ? » (how much)', a: 'combien' },
      { q: 'Inversion with noun: « Le tarif ___ -il dégressif ? » (être, 3sg)', a: 'est' }
    ]
  },
  {
    id: 'g-pc', n: 3, level: 'A2', title: 'Passé composé: the narrative tense',
    why: 'Writing Task 1 is almost always a recount. A clean passé composé is the base of every narrative.',
    rule: ['avoir + past participle: j\'ai parlé, j\'ai fini, j\'ai attendu',
           'être verbs (DR MRS VANDERTRAMP: devenir, revenir, monter, rester, sortir, venir, aller, naître, descendre, entrer, retourner, tomber, rentrer, arriver, mourir, partir) agree with the subject',
           'Reflexive verbs also take être: je me suis levé(e)',
           'Negation wraps the auxiliary: je n\'ai pas reçu, je ne suis pas allé(e)'],
    examples: [{ fr: 'Le 4 mai, j\'ai commandé un livre sur votre site.', en: 'On 4 May I ordered a book from your site.' },
               { fr: 'Nous sommes restés dix jours chez des amis.', en: 'We stayed ten days with friends.' }],
    traps: ['« j\'ai allé » ✗ — aller takes être → « je suis allé ».',
            'Agreement with avoir only when the direct object precedes: « les lettres que j\'ai écrites » ✓, « j\'ai écrit les lettres » ✓.'],
    drills: [
      { q: 'Je ___ (partir) hier soir.', a: 'suis parti' },
      { q: 'Elle ___ (arriver) à midi.', a: 'est arrivée' },
      { q: 'Nous ___ (recevoir) votre courriel.', a: 'avons reçu' },
      { q: 'Ils ne ___ pas ___ (venir) à la réunion.', a: 'sont venus' },
      { q: 'Je ___ (se lever) à six heures.', a: 'me suis levé' }
    ]
  },
  {
    id: 'g-imp', n: 4, level: 'A2–B1', title: 'Imparfait vs passé composé',
    why: 'Mixing them correctly is the single most-scrutinised grammar point in narrating tasks (Task 1 writing, Task 1/3 speaking).',
    rule: ['Imparfait = background, habit, description: « il faisait beau », « j\'allais au marché »',
           'Passé composé = completed event, foreground action: « j\'ai acheté », « il a plu deux jours »',
           'Imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient',
           'A sentence can hold both: « Je mangeais quand il est arrivé. »'],
    examples: [{ fr: 'Le matin, on allait au marché quand il y avait du poisson frais.', en: 'In the morning we used to go to the market when there was fresh fish.' },
               { fr: 'J\'ai habité trois ans à Lyon, puis je suis parti.', en: 'I lived in Lyon for three years, then I left.' }],
    traps: ['« j\'étais » describes; « j\'ai été » states an event — the second is rarer than you think.',
            'Duration uses passé composé: « j\'ai vécu dix ans ici » ✓.'],
    drills: [
      { q: 'Il ___ (faire) beau quand nous sommes sortis.', a: 'faisait' },
      { q: 'Chaque été, on ___ (aller) à la mer.', a: 'allait' },
      { q: 'Hier soir, je ___ (finir) mon texte.', a: 'ai fini' },
      { q: 'Je ___ (manger) quand tu as appelé.', a: 'mangeais' },
      { q: 'Elle ___ (préférer) rester, mais elle a dû partir.', a: 'préférait' }
    ]
  },
  {
    id: 'g-fut', n: 5, level: 'A2–B1', title: 'Futur proche & futur simple',
    why: 'Speaking Task 1 asks about your plans every single time — and « ce que je ferai après » is the closing move of many Task 3 answers.',
    rule: ['Futur proche = aller + infinitive: decisions and near future: « je vais réviser »',
           'Futur simple = infinitive + ai, as, a, ons, ez, ont: predictions, promises: « je continuerai »',
           'Irregular stems: être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-, devoir → devr-, avoir → aur-',
           'Si + present → futur: « si je réussis, j\'irai »'],
    examples: [{ fr: 'Je vais continuer à lire en français.', en: 'I am going to keep reading in French.' },
               { fr: 'Si tu envoies ton dossier après la date limite, il ne sera pas examiné.', en: 'If you send your file after the deadline, it will not be reviewed.' }],
    traps: ['« si je réussirai » ✗ — after si, use the present: « si je réussis ».'],
    drills: [
      { q: 'Demain, je ___ (réviser) pendant deux heures.', a: 'vais réviser' },
      { q: 'Après l\'examen, je ___ (continuer) à lire. (futur simple)', a: 'continuerai' },
      { q: 'Si nous ___ (pouvoir), nous déménagerons en juin.', a: 'pouvons' },
      { q: 'Elle ___ (être) disponible lundi. (futur simple)', a: 'sera' },
      { q: 'Vous ___ (avoir) une réponse dans deux jours.', a: 'aurez' }
    ]
  },
  {
    id: 'g-cond', n: 6, level: 'B1', title: 'Conditional: politeness and hypothesis',
    why: 'Speaking Task 2 rewards requesting politely, and « je voudrais / pourriez-vous » is scored vocabulary, not decoration.',
    rule: ['Conditionnel présent = infinitive stem + ais, ait, ions, iez, aient',
           'Politeness: « je voudrais », « pourriez-vous », « il serait utile de »',
           'Hypothesis: si + imparfait → conditionnel: « si j\'avais le temps, je participerais »',
           'Advice: « tu devrais », « il faudrait »'],
    examples: [{ fr: 'Pourriez-vous me préciser les conditions de résiliation ?', en: 'Could you clarify the cancellation conditions?' },
               { fr: 'Si la ville mettait en place une navette, le projet serait acceptable.', en: 'If the city introduced a shuttle, the project would be acceptable.' }],
    traps: ['« si j\'aurais » ✗ → « si j\'avais ».', '« je veux » is direct; « je voudrais » is polite — in formal settings always the second.'],
    drills: [
      { q: 'Politeness: « ___ me donner les horaires ? » (pouvoir, vous)', a: 'pourriez-vous' },
      { q: 'Si j\'avais plus de temps, je ___ (participer) au cours du soir.', a: 'participerais' },
      { q: 'Il ___ (falloir) mieux informer les usagers.', a: 'faudrait' },
      { q: 'Advice: « Tu ___ (devoir) relire ton texte. »', a: 'devrais' },
      { q: 'Hypothesis: « Si nous habitions en ville, nous ___ (pouvoir) marcher. »', a: 'pourrions' }
    ]
  },
  {
    id: 'g-pron', n: 7, level: 'B1', title: 'Object pronouns (le, la, lui, leur, y, en)',
    why: 'Listening items routinely test whether you follow a pronoun reference. In writing, pronoun use is a direct range signal.',
    rule: ['le / la / les = direct object: « je le vois »',
           'lui / leur = indirect object (à quelqu\'un): « je lui parle », « je leur écris »',
           'y = place or « à + thing »: « j\'y vais », « j\'y réponds » (rare)',
           'en = « de + noun » / quantity: « j\'en ai deux », « j\'en parle »',
           'Position: before the verb (before the auxiliary in compound tenses): « je l\'ai vu »'],
    examples: [{ fr: 'J\'ai écrit au service client. Je lui ai écrit le 15 mai.', en: 'I wrote to customer service. I wrote to them on 15 May.' },
               { fr: 'Je n\'ai pas de voiture ; je n\'en ai pas besoin.', en: 'I don\'t have a car; I don\'t need one.' }],
    traps: ['« je lui ai vu » ✗ → « je l\'ai vu » (voir takes a direct object).', 'With a person as indirect object use lui/leur, never le/la.'],
    drills: [
      { q: 'Je parle à ma sœur → Je ___ parle.', a: 'lui' },
      { q: 'J\'écris aux clients → Je ___ écris.', a: 'leur' },
      { q: 'Je vais à Montréal → J\'___ vais.', a: 'y' },
      { q: 'Je veux du café → J\'___ veux.', a: 'en' },
      { q: 'Je vois Marie → Je ___ vois.', a: 'la' }
    ]
  },
  {
    id: 'g-rel', n: 8, level: 'B1', title: 'Relative pronouns: qui, que, dont, où',
    why: 'One relative clause per paragraph reads immediately as B2. Under-use is the most common reason an otherwise correct text stays at B1.',
    rule: ['qui = subject: « un document qui traite de… »',
           'que = direct object: « le texte que j\'ai lu »',
           'dont = de + noun: « un sujet dont on parle beaucoup »',
           'où = place or time: « la ville où j\'habite », « le jour où… »',
           'ce qui / ce que = « what »: « ce qui m\'a surpris, c\'est… »'],
    examples: [{ fr: 'Les deux documents qui m\'ont été présentés abordent la même question.', en: 'The two documents I was given address the same question.' },
               { fr: 'Ce qui me semble difficile, c\'est la compréhension orale.', en: 'What seems difficult to me is listening comprehension.' }],
    traps: ['« le livre que je parle » ✗ → « le livre dont je parle » (parler de).', 'Never « que » as a subject.'],
    drills: [
      { q: 'Le texte ___ je parle est court. (parler de)', a: 'dont' },
      { q: 'La ville ___ j\'habite est calme.', a: 'où' },
      { q: 'Les personnes ___ viennent sont surtout des jeunes.', a: 'qui' },
      { q: 'Le livre ___ j\'ai lu est passionnant.', a: 'que' },
      { q: '___ m\'intéresse, c\'est la conclusion.', a: 'ce qui' }
    ]
  },
  {
    id: 'g-subj', n: 9, level: 'B2', title: 'Subjunctive: the triggers, not the endings',
    why: 'Subjunctive use is a visible B2 marker in writing. Learn the triggers; the conjugation is then mechanical.',
    rule: ['Triggers: il faut que, je veux que, bien que, pour que, avant que, à condition que, il est important que',
           'Endings (present): -e, -es, -e, -ions, -iez, -ent',
           'Irregulars: être → sois/soit/soyons/soient; avoir → aie/ait/ayons/aient; faire → fasse; aller → aille; pouvoir → puisse',
           'Avoid it after espérer que, parce que, pendant que (those take the indicative)'],
    examples: [{ fr: 'Il faut que je termine le dossier avant de partir.', en: 'I need to finish the file before leaving.' },
               { fr: 'Bien que la note soit indispensable, son usage classant pose problème.', en: 'Although grades are indispensable, their ranking use is problematic.' }],
    traps: ['« bien que » + indicative ✗ → subjunctive.', '« j\'espère que tu viens » ✓ — no subjunctive after espérer.'],
    drills: [
      { q: 'Il faut que tu ___ (venir) mardi.', a: 'viennes' },
      { q: 'Bien qu\'il ___ (être) tard, elle continue.', a: 'soit' },
      { q: 'Pour que nous ___ (pouvoir) réussir, il faut réviser.', a: 'puissions' },
      { q: 'Je veux que vous ___ (faire) un effort.', a: 'fassiez' },
      { q: 'Il est important que tu ___ (avoir) les documents.', a: 'aies' }
    ]
  },
  {
    id: 'g-conn', n: 10, level: 'B1–B2', title: 'Connectors: the cheapest score you can buy',
    why: 'Coherence is one of four rubric criteria, and explicit connectors are what examiners can hear. Learning 20 of them lifts both writing and speaking.',
    rule: ['Order: d\'abord, ensuite, puis, enfin, en dernier lieu',
           'Contrast: mais, cependant, toutefois, en revanche, or, alors que',
           'Consequence: donc, par conséquent, c\'est pourquoi, si bien que',
           'Addition: de plus, par ailleurs, qui plus est, non seulement… mais aussi',
           'Concession: certes… cependant, il est vrai que… mais, bien que + subj.',
           'Conclusion: en conclusion, en définitive, au terme de cette réflexion, en somme',
           'Opinion: à mon sens, selon moi, il me semble que, force est de constater que'],
    examples: [{ fr: 'D\'une part, la téléconsultation évite des semaines d\'attente ; d\'autre part, elle ne permet pas d\'examiner le patient.', en: 'On one hand it avoids weeks of waiting; on the other, it does not allow examination.' },
               { fr: 'Certes, l\'histoire rassure ; cependant, elle ne dit rien du rythme actuel.', en: 'History may reassure; however, it says nothing about the current pace.' }],
    traps: ['« en revanche » ≠ « par contre » in formal writing — the second is less accepted in an examination essay.',
            'Don\'t stack connectors: « donc par conséquent ainsi » is a red flag, not a signal.'],
    drills: [
      { q: 'Add contrast (formal): « La mesure est utile. ___, elle coûte cher. »', a: 'en revanche' },
      { q: 'Add order: « ___, je voudrais préciser le problème. »', a: 'd\'abord' },
      { q: 'Add consequence: « Les loyers augmentent ; ___ les jeunes partent. »', a: 'c\'est pourquoi' },
      { q: 'Concession opener: « ___, la flexibilité est utile ; mais elle exige des règles. »', a: 'certes' },
      { q: 'Add addition (formal): « ___, les entreprises créent des postes. »', a: 'par ailleurs' }
    ]
  },
  {
    id: 'g-reg', n: 11, level: 'B1', title: 'Register: tu vs vous, and the formal letter frame',
    why: 'Task 2 speaking is scored on register, and writing a formal letter to a friend (or the reverse) costs you points for nothing.',
    rule: ['tu: friends, family, children, close colleagues by agreement',
           'vous: strangers, institutions, shops, superiors, anyone older',
           'Formal letter: « Madame, Monsieur, » → body → « Veuillez agréer, Madame, Monsieur, mes salutations distinguées. »',
           'Opening: « Je vous écris pour… » ; closing: « Je reste à votre disposition. »',
           'Never switch register inside one text or one answer'],
    examples: [{ fr: 'Madame, Monsieur, je vous écris au sujet de la commande n° 48231.', en: 'Dear Sir or Madam, I am writing about order no. 48231.' },
               { fr: 'Salut Julie, je t\'écris parce que j\'ai enfin déménagé.', en: 'Hi Julie, I\'m writing because I finally moved.' }],
    traps: ['« Bonjour Madame » in a formal letter → acceptable in email, not in the exam\'s formal letter.',
            'Using « tu » with an examiner in a role-play where you are a client → register error.'],
    drills: [
      { q: 'Formal closing: « Veuillez ___ , Madame, mes salutations distinguées. »', a: 'agréer' },
      { q: 'You write to an electricity provider. Use ___ .', a: 'vous' },
      { q: 'Formal opening formula: « Je vous écris ___ vous informer que… »', a: 'pour' },
      { q: 'You text your brother. Use ___ .', a: 'tu' },
      { q: 'Formal addressee pronoun in the salutation: « Madame, ___ , »', a: 'Monsieur' }
    ]
  },
  {
    id: 'g-passive', n: 12, level: 'B2', title: 'Passive, impersonal & nominalisation',
    why: 'Reading texts — and your own Task 3 — live in this register: « il a été décidé que… », « les experts soulignent que… ».',
    rule: ['Passive: être + past participle (+ par): « la mesure a été annoncée par la mairie »',
           'Impersonal: on, il est + adj + que, il a été décidé de',
           'Reported: selon X, d\'après X, X affirme que, X rappelle que, on entend souvent dire que',
           'Nominalisation: « les élèves échouent » → « l\'échec des élèves »'],
    examples: [{ fr: 'Il a été décidé de reporter la réunion à jeudi.', en: 'It was decided to postpone the meeting to Thursday.' },
               { fr: 'Les syndicats dénoncent un manque de concertation, tandis que la direction assure que…', en: 'The unions condemn a lack of consultation, while management insists that…' }],
    traps: ['Passive agreement: « la mesure a été annoncée » ✓ (not « annoncé »).', 'Don\'t overuse on + verb in formal writing — « on » reads informal.'],
    drills: [
      { q: 'Active → passive: « La mairie a annoncé la mesure. » → « La mesure a ___ annoncée. »', a: 'été' },
      { q: 'Impersonal: « ___ a été décidé de reporter le débat. »', a: 'il' },
      { q: 'Reported speech opener: « ___ les démographes, l\'apport migratoire est nécessaire. » (According to)', a: 'selon' },
      { q: 'Nominalise: « Les loyers augmentent. » → « L\'___ des loyers. »', a: 'augmentation' },
      { q: 'Formal impersonal: « ___ faut se garder de conclure. »', a: 'il' }
    ]
  },
  {
    id: 'g-tenses2', n: 13, level: 'B2', title: 'Plus-que-parfait & hypothesis in the past',
    why: 'The last grammatical rung before C1 argumentation — useful for « si j\'avais su… » and for narrating background.',
    rule: ['Plus-que-parfait = imparfait of auxiliary + past participle: « j\'avais déjà lu ce texte »',
           'Hypothesis in the past: si + plus-que-parfait → conditionnel passé: « si tu avais envoyé ton dossier, il aurait été examiné »',
           'Regret: j\'aurais dû + infinitive'],
    examples: [{ fr: 'J\'avais besoin de déconnecter après six mois de travail intense.', en: 'I needed to disconnect after six intense months of work.' },
               { fr: 'Si la ville avait mis en place une navette, le projet aurait été accepté.', en: 'If the city had introduced a shuttle, the project would have been accepted.' }],
    traps: ['Two si-clauses almost never appear together — the condition is si + plus-que-parfait, the result is conditionnel passé.'],
    drills: [
      { q: 'Avant ce voyage, je n\'___ jamais ___ (quitter) mon pays.', a: 'avais jamais quitté' },
      { q: 'Si tu ___ (envoyer) ton dossier, il aurait été examiné.', a: 'avais envoyé' },
      { q: 'J\'___ (devoir) relire mon texte avant de l\'envoyer.', a: 'aurais dû' },
      { q: 'Quand je suis arrivé, elle ___ (partir).', a: 'était partie' },
      { q: 'Si nous avions su, nous ___ (venir).', a: 'serions venus' }
    ]
  },
  {
    id: 'g-time', n: 14, level: 'A2–B1', title: 'Time markers, numbers and the speed traps',
    why: 'Listening is where quantity words are exchanged: 60 vs 75 %, 18:00 vs 20:00, mardi vs jeudi. Rhythm matters as much as vocabulary.',
    rule: ['hier, avant-hier, la semaine dernière, il y a trois jours',
           'dans deux jours, à partir de, jusqu\'à, d\'ici mardi',
           'depuis (still going), pendant (completed duration), pour (intended duration)',
           'Numbers: soixante-dix (70), quatre-vingts (80), quatre-vingt-dix (90); « quinze heures » = 15:00, « vingt heures » = 20:00'],
    examples: [{ fr: 'La bibliothèque fermera à dix-huit heures en semaine et jusqu\'à vingt heures le jeudi.', en: 'The library will close at 18:00 on weekdays and stay open until 20:00 on Thursdays.' },
               { fr: 'J\'habite ici depuis deux ans, et j\'ai vécu trois ans à Lyon auparavant.', en: 'I have lived here for two years, and lived in Lyon for three years before that.' }],
    traps: ['« depuis » + present = still true; « pendant » = finished period.', 'In an announcement, times are given as 24h clocks: « dix-neuf heures trente » = 19:30.'],
    drills: [
      { q: 'Still going: « J\'habite ici ___ deux ans. »', a: 'depuis' },
      { q: 'Completed: « J\'ai vécu trois ans ___ Lyon. »', a: 'à' },
      { q: 'Write in figures: quatre-vingt-dix = ___', a: '90' },
      { q: 'Write in figures: vingt heures = ___', a: '20' },
      { q: 'Future point: « Le dossier doit être envoyé ___ vendredi. »', a: 'avant' }
    ]
  }
];
