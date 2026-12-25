/* ============================================================
   data/speaking.js — Expression orale: 3 tasks, ~12 minutes
   Task 1 (2 min, no prep): directed interview — build a FACT BANK,
     never write sentences.
   Task 2 (2 min prep + ~3.5 min): you ASK the questions — prep a
     KEYWORD list, master all 3 question forms, tu vs vous.
   Task 3 (no prep, ~4.5 min): defend a point of view — Position,
     Argument, Example, Concession, close. Never recite a memorised text.
   ============================================================ */
window.DATA_SPEAKING = {
  meta: {
    tasks: [
      { id: 1, label: 'Tâche 1 · Entretien dirigé', prep: 0, speak: 120,
        blurb: 'No preparation. The examiner asks about your life, work, studies, plans. Answers should be spontaneous — but built from prepared material.' },
      { id: 2, label: 'Tâche 2 · Exercice en interaction', prep: 120, speak: 210,
        blurb: 'You get a situation and 2 minutes of SILENT prep (no writing). Then you ask the questions — you are the one who drives the exchange. Use tu or vous correctly.' },
      { id: 3, label: 'Tâche 3 · Expression d\'un point de vue', prep: 0, speak: 270,
        blurb: 'A document with a point of view. No preparation. Argue for or against. Candidates who never concede rarely pass NCLC 7 — the concession is where the points are.' }
    ],
    rubric: [
      { c: 'Task completion', d: 'Did you answer the question and use the whole time? Under 2 minutes in Task 3 caps the score.' },
      { c: 'Coherence & fluency', d: 'Is there a hearable plan? Explicit connectors. No long freezes (3+ seconds).' },
      { c: 'Linguistic range', d: 'Varied tenses, complex structures (relatives, subjunctive, conditionals), precise vocabulary — without repeating yourself.' },
      { c: 'Phonological clarity', d: 'Intelligible, varied intonation, meaningful pauses. You are allowed to be non-native — you are not allowed to be unclear.' }
    ],
    fillers: {
      good: ['En d\'autres termes…', 'Ce que je veux dire, c\'est que…', 'Prenons un exemple concret…', 'Si je puis dire…', 'Autrement dit…', 'Il me semble important de préciser que…'],
      bad: ['euh… (every 3 words)', 'silence > 3 seconds', 'switching to English', 'reading aloud from notes', 'a memorised paragraph']
    },
    rescue: ['C\'est une question intéressante. Pour ma part…', 'Je voudrais nuancer ce point…', 'Reprenons…', 'Bon, alors, je dirai ceci :…', 'Pardonnez-moi, je voulais dire…']
  },

  /* ---------- TASK 1: fact bank + questions ---------- */
  factBank: {
    blurb: 'Goal: 20 facts about yourself you can say in French without thinking. Do NOT write full sentences — write keywords. Then combine them in any order, because the examiner decides the order.',
    categories: [
      { name: 'Identity', facts: ['Prénom et nom (+ spelling if asked)', 'Âge', 'Ville d\'origine / ville actuelle', 'Situation familiale / enfants'] },
      { name: 'Work & studies', facts: ['Mon métier / mes études', 'Depuis combien de temps', 'Ce que j\'aime dans mon travail', 'Une difficulté du métier'] },
      { name: 'Daily life', facts: ['Ma routine', 'Mon trajet', 'Ce que je fais le week-end', 'Un loisir que je pratique'] },
      { name: 'French & plans', facts: ['Depuis quand j\'apprends le français', 'Pourquoi je l\'apprends', 'Ma méthode', 'Mon objectif (NCLC 7, permis de travail, résidence permanente)', 'Ce que je ferai après l\'examen'] }
    ],
    questions: [
      { q: 'Pouvez-vous vous présenter ?', model: "Je m'appelle Wei Chen, j'ai trente-deux ans et j'habite à Toronto depuis six ans. Je suis ingénieur dans une entreprise de construction, et j'ai deux enfants. En fait, j'apprends le français parce que je souhaite immigrer au Canada avec ma famille.", tip: 'Answer + one extra detail. Never stop at the fact.' },
      { q: 'Que faites-vous dans la vie ?', model: "Je travaille comme comptable dans un cabinet de taille moyenne. Je m'occupe des déclarations fiscales des petites entreprises. Ce que j'aime beaucoup, c'est le contact avec les clients ; ce qui est plus difficile, ce sont les délais de mars." },
      { q: 'Pourquoi apprenez-vous le français ?', model: "D'abord pour mon projet d'immigration : il me faut le niveau NCLC 7 dans les quatre compétences. Ensuite parce que je travaille dans une équipe bilingue et que je perds beaucoup d'informations à l'écrit." },
      { q: 'Depuis combien de temps apprenez-vous le français ?', model: "J'ai commencé il y a environ sept mois, avec deux heures par jour. Les trois premiers mois ont été difficiles, surtout pour comprendre les gens qui parlent vite." },
      { q: 'Comment apprenez-vous le français ?', model: "Je travaille surtout par l'écrit : je rédige un texte court chaque jour et je le corrige ensuite. Le matin, j'écoute des nouvelles en français pendant mon trajet, et le soir, je m'enregistre en train de parler pendant vingt minutes." },
      { q: 'Quelle est votre journée type ?', model: "Je me lève à six heures, je déjeune vers sept heures et demie et j'arrive au travail à huit heures et demie. Le soir, je rentre vers dix-huit heures ; ensuite, je fais le dîner et je travaille mon français pendant une heure." },
      { q: 'Quels sont vos loisirs ?', model: "J'aime beaucoup la photographie, surtout les paysages. Le week-end, je sors souvent à vélo avec mes enfants ; on fait vingt ou trente kilomètres quand il fait beau." },
      { q: 'Vous préférez la ville ou la campagne ?', model: "Je préfère la ville pour les services et les transports, mais je me sens mieux à la campagne le week-end. Si je pouvais choisir, j'habiterais en banlieue, pour avoir les deux." },
      { q: 'Parlez-moi de votre famille.', model: "Je suis marié depuis huit ans et j'ai deux enfants, une fille de six ans et un garçon de trois ans. Mes parents vivent encore dans mon pays d'origine, et je leur téléphone chaque dimanche." },
      { q: 'Quel est votre dernier voyage ?', model: "L'été dernier, je suis allé à Vancouver avec ma famille pendant dix jours. Nous avons visité le parc Stanley et fait le trajet en voiture jusqu'à Banff. Ce qui m'a le plus surpris, c'est la taille des montagnes." },
      { q: 'Aimez-vous la cuisine ? Que mangez-vous habituellement ?', model: "J'adore cuisiner, surtout les plats de mon enfance. En semaine, je mange léger : une soupe et du riz, souvent. Le vendredi, en revanche, on commande ou on prépare quelque chose de plus long à faire." },
      { q: 'Que lisez-vous ou regardez-vous ?', model: "Je regarde des séries canadiennes avec des sous-titres français. Pour l'instant, j'ai du mal à suivre sans sous-titres, alors je remets souvent la même scène pour comprendre." },
      { q: 'Que ferez-vous ce week-end ?', model: "Samedi matin, je vais réviser pendant deux heures, puis je vais faire les courses. Dimanche, nous allons chez des amis pour un dîner — je vais apporter un dessert, comme d'habitude." },
      { q: 'Pourquoi voulez-vous immigrer au Canada ?', model: "Pour trois raisons : l'emploi, la stabilité et l'avenir de mes enfants. Je pense aussi que c'est un pays où les diplômes étrangers sont reconnus, même si la procédure est longue." },
      { q: 'Quel est le plus grand défi de votre apprentissage ?', model: "La compréhension orale, sans hésitation. Je comprends très bien quand je lis, mais quand quelqu'un parle vite, je perds le début de la phrase et je dois deviner la suite." },
      { q: 'Quelle est votre plus grande qualité ?', model: "Je dirais que je suis patient. Je recommence volontiers dix fois de suite jusqu'à ce que ce soit juste, et c'est ce qui m'a permis de tenir sept mois sans perdre la motivation." },
      { q: 'Que faites-vous pour rester motivé ?', model: "Je note chaque semaine ce que j'ai progressé. Quand je réécoute un enregistrement de mes premières semaines, je mesure la différence, et ça me rassure." },
      { q: 'Décrivez votre maison ou votre appartement.', model: "J'habite dans un petit appartement de deux pièces au troisième étage. La cuisine est très claire le matin, et il y a un balcon où je prends mon café quand il fait chaud." },
      { q: 'Comment votre vie changera-t-elle après l\'examen ?', model: "Après l'examen, je compte continuer à lire en français et à regarder des films sans sous-titres. J'aimerais aussi m'inscrire dans une association où je pourrais converser avec des gens de la communauté francophone." },
      { q: 'Selon vous, quel est le meilleur moyen d\'apprendre une langue ?', model: "Il n'y a pas de méthode unique, mais je suis convaincu qu'il faut pratiquer tous les jours, même peu. La régularité compte plus que la durée : vingt minutes chaque jour valent mieux que trois heures le dimanche." }
    ]
  },

  /* ---------- TASK 2: interaction scenarios ---------- */
  scenarios: [
    { id: 's2-1', level: 'A2–B1', title: 'Vous cherchez un logement à louer',
      situation: "Vous cherchez un appartement à louer dans le quartier où vous venez d'être muté(e). Vous rencontrez le propriétaire, qui vous fait visiter. Posez-lui des questions sur le logement, le quartier et les conditions du bail.",
      mustAsk: ['Le loyer et ce qu\'il comprend', 'Le nombre de pièces et l\'étage', 'Les conditions du bail (durée, dépôt)', 'Le quartier (transports, commerces)'],
      register: 'vous',
      model: "Bonjour, merci de me faire visiter. D'abord, je voudrais savoir quel est le montant exact du loyer, et est-ce que les charges sont comprises ? Ensuite, puisque j'aimerais savoir où je jetterais mes poubelles, pourriez-vous m'expliquer comment fonctionne le tri dans le bâtiment ? ... Et une dernière chose : à partir de quand l'appartement serait-il libre ?",
      tips: ['Open with a prepared question so you never start with silence.', 'Use the conditional: « Pourriez-vous me préciser… », « Je voudrais savoir si… »', 'End each answer with a follow-up — that shows interaction, which is the whole point of Task 2.'],
      note: 'Task 2 is the only task where the examiner expects you to DRIVE. As soon as you get an answer, chain a follow-up.' },
    { id: 's2-2', level: 'B1', title: 'Vous voulez vous inscrire dans une salle de sport',
      situation: "Vous souhaitez vous inscrire dans une salle de sport près de chez vous. Le responsable vous reçoit. Posez des questions sur les horaires, les tarifs, les activités proposées et les conditions d'inscription.",
      mustAsk: ['Horaires d\'ouverture', 'Tarifs et frais cachés', 'Cours proposés / niveau requis', 'Conditions: engagement, annulation, essai gratuit'],
      register: 'vous',
      model: "Bonjour, je viens me renseigner sur vos abonnements. Pourriez-vous me dire quels sont les horaires d'ouverture en semaine ? Et est-ce que le tarif mensuel comprend les cours collectifs ? Je voudrais aussi savoir s'il serait possible d'essayer une séance avant de m'engager... Et quelles sont les conditions pour résilier le contrat ?",
      tips: ['Ask about what is NOT said: « Est-ce qu\'il y a des frais supplémentaires ? »', 'Master all three forms of the same question: « Est-ce que les cours sont inclus ? » / « Les cours sont-ils inclus ? » / « Les cours sont inclus ? » (rising tone)'],
      note: 'Using all three question forms in one answer is a cheap and reliable range signal.' },
    { id: 's2-3', level: 'B1', title: 'Vous organisez une sortie avec des amis',
      situation: "Vous organisez une sortie pour l'anniversaire d'une amie. Vous téléphonez au restaurant pour préparer la soirée et poser toutes les questions nécessaires.",
      mustAsk: ['Réservation pour combien de personnes', 'Menu de groupe / prix par personne', 'Possibilité de gâteau / surprise', 'Accès et heure limite'],
      register: 'vous',
      model: "Bonjour, j'organise l'anniversaire d'une amie et nous serions huit samedi soir. Pourriez-vous me dire s'il vous reste une table pour huit vers vingt heures ? Est-ce que vous proposez un menu pour les groupes, et à quel prix par personne ? ... Et finalement, est-ce qu'il serait possible d'apporter un gâteau surprise ?",
      tips: ['The pre-dinner phone call is the most common Task 2 setting. Learn 5 opening formulas and you can start any scenario.'],
      note: 'Preparing a keyword list in the 2 minutes (8 personnes, samedi 20h, menu groupe, gâteau, prix) is allowed. Writing full sentences is not — and reading them is audible.' },
    { id: 's2-4', level: 'B1–B2', title: 'Vous signalez un problème à votre voisin',
      situation: "Votre voisin fait du bruit tard le soir et vous n'arrivez plus à dormir. Vous allez le voir pour en parler et trouver une solution. Faites preuve de diplomatie.",
      mustAsk: ['Describe the problem without accusing', 'Explain the consequence', 'Ask about his constraints', 'Propose a solution + agree a rule'],
      register: 'vous (if older / unknown) or tu (if you already know him)',
      model: "Bonsoir, excusez-moi de vous déranger. Je voudrais vous parler d'une chose qui me gêne depuis quelques semaines : il m'arrive d'entendre de la musique vers minuit, et comme je me lève tôt, j'ai du mal à me rendormir. Je me demandais si vous pourriez baisser le son après vingt-deux heures ; mais peut-être que vous ne vous en rendez pas compte ? Est-ce que cela vous poserait un problème de mettre un casque après certains soirs ?",
      tips: ['The diplomatic pattern: describe + explain impact + ask + propose. Never accuse — « j\'ai du mal », not « vous faites trop de bruit »'],
      note: 'This scenario is where register matters most. Decide up front whether you are using tu or vous, and never switch mid-answer — switching is penalised.' },
    { id: 's2-5', level: 'B2', title: 'Vous négociez avec un fournisseur',
      situation: "Vous avez reçu une facture erronée d'un fournisseur (un montant trop élevé). Vous l'appelez pour régler la situation : demandez des explications, expliquez votre point de vue et proposez une solution.",
      mustAsk: ['Ask what the total includes', 'State the discrepancy', 'Ask for the corrected invoice', 'Propose a deadline / next step'],
      register: 'vous (formal, professional)',
      model: "Bonjour, je vous appelle au sujet de la facture n° 2041 que nous avons reçue hier. Je voudrais comprendre le montant total : nous avions convenu d'un tarif de 800 dollars, or la facture indique 1 200 dollars. Pourriez-vous vérifier si des frais supplémentaires ont été ajoutés ? Je vous prie aussi de bien vouloir nous envoyer une facture rectifiée avant la fin de la semaine. Si cela vous convient, je vous envoie tout de suite la copie du bon de commande par courriel.",
      tips: ['« Or » is the B2 contrast word for describing a discrepancy.', 'Always close with a concrete next step — that is what makes it a negotiation and not a monologue.'],
      note: 'Professional register: avoid contractions and casual fillers; use « je vous prie de bien vouloir », « pourriez-vous vérifier ». This is the highest-value register to rehearse.' },
    { id: 's2-6', level: 'B2', title: 'Vous demandez un arrangement à votre employeur',
      situation: "Vous devez vous absenter plusieurs jours pour passer un examen. Vous demandez à votre responsable de vous accorder quelques jours de congé ou un aménagement d'horaires. Préparez votre demande et votre argumentation.",
      mustAsk: ['State your request clearly', 'Give the reason and dates', 'Propose how the work will be covered', 'Ask about the process / confirmation'],
      register: 'vous (formal, with a slightly familiar tone to a known manager)',
      model: "Bonjour Madame Tremblay, est-ce que vous auriez quelques minutes ? Je voudrais vous demander un aménagement pour les deux prochaines semaines : je passe un examen linguistique le 14 et j'aurais besoin de trois jours de congé. Si cela est possible, je propose de terminer le dossier Fournier avant de partir et de demander à Karim de prendre le suivi. Pourriez-vous me faire savoir si une demande écrite est nécessaire ?",
      tips: ['The rule of three: request → reason → what you offer in return. That turns a request into a proposal.'],
      note: 'Workplace role-plays are frequent. Prepare 3 sentences of "what I can offer" and they will reuse across scenarios.' }
  ],

  /* ---------- TASK 3: theme bank ---------- */
  themes: [
    { id: 'th1', name: 'Work & employment', fr: 'Le travail et l\'emploi',
      for: ['Le télétravail réduit les trajets et rend des heures à la vie personnelle.', 'La formation continue permet aux salariés de suivre les mutations technologiques.'],
      against: ['L\'isolement guette les jeunes recrues qui n\'ont plus de collègues.', 'La disponibilité permanente efface la frontière entre vie privée et professionnelle.'],
      example: 'Une infirmière immigrante qui, après huit mois de cours, voit son diplôme reconnu et son salaire doubler.',
      concession: 'Certes, la flexibilité profite à l\'employeur comme au salarié ; cependant, sans règles claires, elle se retourne contre le salarié.' },
    { id: 'th2', name: 'Technology & AI', fr: 'La technologie et l\'intelligence artificielle',
      for: ['L\'IA automatise les tâches répétitives et libère du temps pour ce qui exige un jugement humain.', 'Les outils numériques donnent accès à des services qu\'on n\'avait pas près de chez soi.'],
      against: ['Les emplois détruits et les emplois créés n\'exigent pas les mêmes compétences : le chômage de transition est réel.', 'La vie privée devient une marchandise dès qu\'un service est gratuit.'],
      example: 'Un ancien agent de saisie ne devient pas automatiquement technicien : la reconversion suppose une formation massive.',
      concession: 'Il est vrai que chaque révolution technique a fini par créer des emplois ; mais le rythme actuel est beaucoup plus rapide, et une vie professionnelle ne suffit pas à s\'adapter.' },
    { id: 'th3', name: 'Environment', fr: 'L\'environnement',
      for: ['Les gestes individuels, s\'ils se généralisent, modifient les habitudes de consommation.', 'La transition écologique crée des emplois locaux non délocalisables.'],
      against: ['Les émissions dépendent d\'abord de quelques industries et infrastructures.', 'Le coût de la transition pèse d\'abord sur les ménages modestes.'],
      example: 'Une loi sur la circulation alternée a amélioré la qualité de l\'air en quelques semaines, mais sans transports publics, les plus pauvres ont été les premiers pénalisés.',
      concession: 'Certes, les comportements individuels ne suffisent pas ; cependant, une société qui ne change pas ses habitudes ne votera pas les règles contraignantes.' },
    { id: 'th4', name: 'Immigration & integration', fr: 'L\'immigration et l\'intégration',
      for: ['L\'immigration compense le vieillissement démographique et soutient la croissance.', 'La diversité culturelle enrichit l\'économie et les échanges.'],
      against: ['L\'intégration demande des moyens : logement, langue, reconnaissance des diplômes.', 'Sans planification, l\'arrivée de populations nouveaux crée des tensions locales.'],
      example: 'Le décalage de perception : le public estime la part des immigrés à 35 % alors qu\'elle avoisine 10 %.',
      concession: 'Certes, la question de l\'intégration est légitime ; cependant, elle porte sur les moyens et non sur le principe de l\'accueil.' },
    { id: 'th5', name: 'Education', fr: 'L\'éducation',
      for: ['L\'évaluation permet à l\'élève de savoir où il en est.', 'Les outils numériques rendent les ressources accessibles aux élèves isolés.'],
      against: ['La compétition scolaire décourage les élèves moyens au lieu de les faire progresser.', 'Le numérique sans formation des enseignants déplace le problème au lieu de le résoudre.'],
      example: 'Un enseignant qui commente une copie au lieu d\'y écrire seulement une note : l\'élève comprend ce qu\'il doit corriger.',
      concession: 'Bien que les notes soient indispensables pour évaluer les acquis, leur usage classant est le vrai sujet.' },
    { id: 'th6', name: 'Health', fr: 'La santé',
      for: ['La téléconsultation évite plusieurs semaines d\'attente pour une question simple.', 'La prévention coûte moins cher que le traitement des maladies chroniques.'],
      against: ['La téléconsultation ne permet ni de palper ni d\'examiner : elle exclut les personnes âgées.', 'Le manque de médecins en région rurale se creuse malgré les maisons de santé.'],
      example: 'Dans une région dépourvue de médecin traitant, un patient a attendu six semaines un rendez-vous… avant d\'être orienté vers la téléconsultation.',
      concession: 'Il est certain que la technologie apporte des solutions aux régions isolées ; mais elle ne remplace pas la proximité, elle compense son absence.' },
    { id: 'th7', name: 'City life & housing', fr: 'La ville et le logement',
      for: ['La ville concentre les emplois, les services et les transports.', 'Densifier plutôt qu\'étaler limite l\'emménagement et préserve les terrains agricoles.'],
      against: ['Le prix des loyers expulse les jeunes ménages du centre.', 'Sans transports de qualité, la banlieue devient un piège quotidien.'],
      example: 'Des villes moyennes attirent de nouveau grâce au télétravail, mais leurs maires doivent accueillir sans uniformiser.',
      concession: 'Certes, la campagne offre espace et calme ; en revanche, tant que les services et les soignants y sont rares, la ville reste le choix contraint de la majorité.' },
    { id: 'th8', name: 'Social media & information', fr: 'Les réseaux sociaux et l\'information',
      for: ['Chacun accède à l\'information en temps réel, y compris dans les zones mal desservies.', 'Les réseaux ont permis de mobiliser des solidarités locales en quelques heures.'],
      against: ['Une information fausse se diffuse plus vite qu\'une information vérifiée, car elle est plus émouvante.', 'Les algorithmes enferment chacun dans ses convictions et polarisent le débat.'],
      example: 'Une rumeur locale a circulé deux jours avant d\'être démentie ; le démenti, lui, n\'a presque pas été partagé.',
      concession: 'Certes, ce n\'est pas le réseau qui ment ; cependant, son fonctionnement amplifie ce qui choque.' },
    { id: 'th9', name: 'Climate & transport', fr: 'Les transports',
      for: ['La gratuité des transports incite à renoncer à la voiture pour les trajets courts.', 'Le train de nuit redevient une alternative réelle à l\'avion sur les longs trajets.'],
      against: ['Sans service régulier, la voiture reste la seule option pour les habitants des zones étalées.', 'Le coût de la gratuité se reporte sur le contribuable local.'],
      example: 'Un train de nuit avec 85 % d\'occupation : le succès montre que le problème n\'était pas la demande mais l\'offre.',
      concession: 'Bien que la gratuité séduise l\'opinion, elle ne suffit pas : la qualité du service décide de la fidélité des usagers.' },
    { id: 'th10', name: 'Money & consumption', fr: 'La consommation',
      for: ['Les applications de seconde main prolongent la durée de vie des objets.', 'La publicité sur les produits locaux soutient les producteurs de proximité.'],
      against: ['Le marché de l\'occasion ne répare pas le modèle du renouvellement permanent des équipements.', 'L\'endettement des ménages pour des produits de marque reste un réel problème social.'],
      example: 'Un forfait de téléphone en fin de vie vaut moins que la batterie : le vrai frein à la réparation n\'est pas l\'envie mais le coût.',
      concession: 'Certes, la consommation responsable progresse ; cependant, elle reste socialement inégale, car elle suppose un budget disponible.' }
  ],

  /* ---------- TASK 3: argument structure ---------- */
  structures: [
    { name: 'PADE', steps: ['Position — commit in one sentence, immediately', 'Argument 1 + consequence', 'Développement: a concrete example', 'Évaluation: concede the other side, then resolve'] },
    { name: 'Six beats (≈45 s each)', steps: ['Position, one sentence', 'Argument 1 with its consequence', 'Argument 2 with a concrete example', 'Concession: « Cela dit… »', 'Resolution: a middle path', 'Close: restate differently'] }
  ],

  /* ---------- model Task 3 answers ---------- */
  modelAnswers: [
    { id: 'm3-1', theme: 'Technology', prompt: "« L'intelligence artificielle représente un danger pour l'emploi. » Donnez votre point de vue.",
      transcript: "Il me semble que l'intelligence artificielle représente un danger réel, mais un danger qu'il faut préciser, car le mot \"emploi\" cache des situations très différentes.\n\nEn premier lieu, ce sont les tâches qui disparaissent avant les métiers : la saisie de données, la traduction rapide, le service client de premier niveau. Un poste peut ainsi perdre la moitié de son contenu sans être supprimé, et c'est peut-être le plus difficile à vivre pour le salarié concerné.\n\nÀ titre d'exemple, dans les services administratifs, des équipes entières ont vu leurs tâches de vérification automatisées en quelques mois.\n\nCela dit, il ne faut pas nier l'argument inverse : chaque révolution technique a fini par créer autant d'emplois qu'elle n'en a détruit. Certes, l'histoire rassure, cependant elle ne dit rien du rythme, et c'est bien le rythme qui est inédit.\n\nEn définitive, le danger n'est pas la disparition du travail mais l'apparition d'un chômage de transition. C'est pourquoi je suis convaincu que la formation continue et un vrai accompagnement à la reconversion sont plus urgents que l'interdiction de ces outils.",
      notes: 'Position in the first sentence, no warming up. Concession after argument 2. Closes on a concrete recommendation rather than a slogan.' },
    { id: 'm3-2', theme: 'Environment', prompt: "« Chaque citoyen est responsable de l'environnement. » Qu'en pensez-vous ?",
      transcript: "La question qui nous est posée mérite d'être nuancée, car la responsabilité individuelle existe, mais elle ne peut pas porter à elle seule le poids du problème.\n\nD'une part, les gestes quotidiens ont un effet réel : trier, réduire ses trajets, consommer localement. Quand une société entier change ses habitudes, les industriels finissent par s'adapter, car la demande se déplace.\n\nD'autre part, l'argument selon lequel les émissions dépendent d'abord d'un petit nombre d'entreprises et d'infrastructures est solide. En 2021, on a vu qu'aucun effort individuel ne pouvait compenser une centrale ou une flotte de camions.\n\nJe reconnais donc qu'il est tentant de déresponsabiliser le citoyen ; mais c'est aussi politiquement dangereux, car une population habituée à ne rien faire ne vote pas pour les règles contraignantes.\n\nEn conclusion, je pense que la responsabilité n'est pas partagée à parts égales : elle est d'abord collective, mais elle inclut les gestes individuels comme condition de crédibilité.",
      notes: 'Notice the structure: nuance, two arguments, explicit concession, then a political argument that goes beyond the prompt. That is what earns the higher band.' }
  ]
};
