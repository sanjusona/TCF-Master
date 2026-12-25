/* ============================================================
   data/writing.js — Expression écrite: 3 tasks, 60 minutes total
   Task 1: 60–120 words (describe / recount / explain)
   Task 2: 120–150 words (article, letter or note with opinion)
   Task 3: 120–180 words (compare two documents, then give your opinion)
   Word count is not optional: FEI can mark a task "A1 non atteint" if
   you fall outside the range, copy the prompt, or recite a memorised text.
   ============================================================ */
window.DATA_WRITING = {
  meta: {
    totalMinutes: 60,
    tasks: [
      { id: 1, label: 'Tâche 1', min: 60, max: 120, minutes: 15,
        hint: 'Describe, recount or explain a situation. Keep it factual and clear. Watch tu vs vous.' },
      { id: 2, label: 'Tâche 2', min: 120, max: 150, minutes: 20,
        hint: 'Article, letter or note reporting an experience with opinions and arguments.' },
      { id: 3, label: 'Tâche 3', min: 120, max: 180, minutes: 25,
        hint: 'Summarise BOTH documents, then give your own opinion. Missing one document is a classic failure.' }
    ],
    bands: [
      { id: 'a1', label: 'A1', desc: 'Very short, mostly isolated sentences. Present tense only.' },
      { id: 'a2', label: 'A2', desc: 'Short connected sentences on personal topics. Simple connectors (et, mais, parce que).' },
      { id: 'b1', label: 'B1', desc: 'Paragraphs, connected ideas, clear opinion. Basic connectors (d\'abord, ensuite, cependant).' },
      { id: 'b2', label: 'B2', desc: 'Structured argument, concession, examples, varied tenses. Connectors of contrast and consequence.' },
      { id: 'c1', label: 'C1', desc: 'Precise register, nuanced position, sophisticated connectors, no repetition.' }
    ]
  },

  /* ---------- reusable banks ---------- */
  connectors: {
    order: ['d\'abord', 'tout d\'abord', 'en premier lieu', 'ensuite', 'par ailleurs', 'qui plus est', 'enfin', 'en dernier lieu'],
    contrast: ['mais', 'cependant', 'toutefois', 'en revanche', 'or', 'alors que', 'au lieu de', 'néanmoins'],
    consequence: ['donc', 'par conséquent', 'en conséquence', 'c\'est pourquoi', 'si bien que', 'de ce fait', 'il en résulte que'],
    add: ['de plus', 'en outre', 'également', 'par ailleurs', 'qui plus est', 'non seulement… mais aussi'],
    concession: ['certes… cependant', 'il est vrai que… mais', 'bien que + subjonctif', 'même si', 'quoique', 'il ne faut pas nier que'],
    opinion: ['à mon sens', 'selon moi', 'il me semble que', 'à mon avis', 'j\'estime que', 'je suis convaincu(e) que', 'force est de constater que'],
    conclude: ['en conclusion', 'en définitive', 'au terme de cette réflexion', 'pour résumer', 'en somme', 'tout bien considéré'],
    example: ['par exemple', 'ainsi', 'à titre d\'exemple', 'c\'est le cas de', 'comme en témoigne', 'prenons l\'exemple de'],
    open: ['La question qui se pose est la suivante :', 'Ce document traite de…', 'Le sujet évoqué ici présente un enjeu important :', 'Il est question ici de…']
  },

  forms: {
    t1: {
      openings: ['Je vous écris pour vous informer que…', 'Je t\'écris pour te raconter…', 'Je tenais à vous signaler que…', 'Hier, je suis allé(e)…'],
      closings: ['Je reste à votre disposition.', 'Réponds-moi vite !', 'Merci d\'avance pour votre réponse.', 'À très bientôt, j\'espère.'],
      register: ['tu (friend, family, close colleague)', 'vous (institution, shop, unknown person, superior)']
    },
    t2: {
      openings: ['Récemment, j\'ai eu l\'occasion de…', 'À l\'occasion de…', 'Depuis que…', 'Dans cet article, je souhaite revenir sur…'],
      closings: ['En conclusion, il me semble que…', 'Pour toutes ces raisons, je pense que…'],
      register: ['Use « vous » for any formal publication or letter to an institution.']
    },
    t3: {
      openings: ['Les deux documents qui m\'ont été présentés abordent la question de…', 'Ces deux textes traitent d\'un même sujet :…', 'Le premier document présente… tandis que le second souligne…'],
      summarise: ['Le premier document indique que…', 'Quant au second, il met en avant…', 'Si le premier texte insiste sur…, le second rappelle que…'],
      opinion: ['Personnellement, il me semble que…', 'Pour ma part, je suis convaincu(e) que…', 'À mon sens, ces deux points de vue ne sont pas incompatibles :'],
      closings: ['En définitive, je suis convaincu(e) que…', 'Au terme de cette réflexion, il me paraît essentiel que…']
    }
  },

  /* ---------- prompts with model answers ---------- */
  prompts: [
    /* ---- TASK 1 ---- */
    {
      id: 'w1-1', task: 1, level: 'A2–B1', theme: 'Daily life',
      title: 'Vous déménagez dans un nouveau quartier',
      prompt: "Vous venez d'emménager dans un nouveau quartier. Vous écrivez à un(e) ami(e) francophone pour lui décrire votre nouveau logement et votre quartier. Racontez aussi les premières difficultés rencontrées. (60–120 mots)",
      plan: ['Where you moved and when (1–2 sentences)', 'Describe the apartment + one detail you like', 'What the neighbourhood is like', 'One difficulty you ran into', 'Close and invite them to visit'],
      model: "Salut Julie,\n\nComme je te l'avais dit, j'ai enfin déménagé la semaine dernière dans le quartier Saint-Roch. Mon appartement est plus petit que l'ancien, mais il est beaucoup plus lumineux et il donne sur un petit parc. J'ai même un balcon, ce dont je rêvais depuis longtemps.\n\nLe quartier me plaît énormément : il y a un marché tous les samedis matin et la station de métro est à cinq minutes à pied. En revanche, les premiers jours ont été un peu difficiles : je n'avais pas encore internet, et le voisin du dessus travaille de nuit, donc il fait du bruit vers deux heures du matin.\n\nTu devrais venir voir l'appartement quand tu auras le temps !\n\nÀ très vite,\nLina",
      notes: 'Count: ~150 words is over the limit for Task 1 — in the exam, cut the last paragraph and shorten the noise detail. Model answers here run long on purpose: trim yours to land around 100–110.'
    },
    {
      id: 'w1-2', task: 1, level: 'A2–B1', theme: 'Narration · past tenses',
      title: 'Un voyage mémorable',
      prompt: "Vous avez fait un voyage marquant. Racontez-le à un(e) ami(e) : où vous êtes allé(e), ce que vous avez fait et pourquoi ce voyage a été important pour vous. (60–120 mots)",
      plan: ['When and where', '2–3 things you did (passé composé)', 'Describe the situation (imparfait)', 'Why it mattered to you'],
      model: "Salut Marc,\n\nJe t'écris parce que je veux absolument te raconter mon voyage en Bretagne le mois dernier. Je suis resté dix jours chez des amis, dans un petit village au bord de la mer.\n\nLe temps était magnifique, même s'il a plu deux jours. Le matin, on allait au marché quand il y avait du poisson frais, et l'après-midi, on marchait le long des dunes pendant deux ou trois heures. Le soir, on mangeait des crêpes et on discutait jusqu'à minuit.\n\nCe voyage a été important pour moi parce que j'avais besoin de déconnecter après six mois de travail intense.\n\nÀ toi,\nSofia",
      notes: 'Demonstrates the target grammar: passé composé for actions, imparfait for background. Note the two time markers « le matin / l\'après-midi / le soir » that structure the narrative. ~140 words — trim to under 120 for the real task.'
    },
    {
      id: 'w1-3', task: 1, level: 'B1', theme: 'Problem + request (formal)',
      title: 'Un problème avec une commande',
      prompt: "Vous avez commandé un livre en ligne il y a trois semaines et vous ne l'avez pas encore reçu. Vous écrivez au service client pour expliquer la situation et demander une solution. (60–120 mots)",
      plan: ['Who you are + your order number', 'What you ordered and when', 'The problem', 'What you have already tried', 'What you ask for — use the conditional'],
      model: "Madame, Monsieur,\n\nLe 4 mai dernier, j'ai commandé sur votre site le roman « Le Voyage d'hiver » (commande n° 48 231). Vous avez encaissé le paiement le 5 mai, mais trois semaines plus tard, je n'ai toujours rien reçu.\n\nJ'ai vérifié l'adresse de livraison dans mon compte : elle est correcte. Je vous ai également écrit le 15 mai pour signaler le problème, sans recevoir de réponse.\n\nJe vous prie donc de bien vouloir me confirmer la date d'expédition, ou de me rembourser la somme versée si le colis a été perdu. Je reste à votre disposition pour tout renseignement complémentaire.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nN. Diallo",
      notes: 'Register: formal « vous », full letter frame, conditional « je vous prie de bien vouloir », double demand (confirm OR reimburse) — a very safe pattern for Task 1.'
    },
    {
      id: 'w1-4', task: 1, level: 'B1–B2', theme: 'Explanation',
      title: 'Pourquoi vous apprenez le français',
      prompt: "Un(e) collègue francophone vous demande pourquoi vous apprenez le français. Expliquez vos raisons, votre méthode et ce qui vous paraît le plus difficile. (60–120 mots)",
      plan: ['Reason (personal + professional)', 'Methods you are using', 'What is hardest', 'One thing you have already noticed'],
      model: "Bonjour Claire,\n\nTu m'as demandé pourquoi j'apprenais le français. D'abord, pour mon projet d'immigration au Canada : je dois atteindre le niveau NCLC 7 dans les quatre compétences. Ensuite parce que j'aimerais travailler dans une équipe où le français est employé.\n\nJe travaille surtout à l'écrit, en rédigeant un texte court chaque jour, et je ressaye de parler au moins vingt minutes par jour. Ce qui me semble le plus difficile, c'est la compréhension orale : les gens parlent vite et ils enchaînent les mots, si bien que je perds parfois le début d'une phrase.\n\nEn revanche, j'ai déjà remarqué que je comprends mieux la structure des phrases qu'il y a six mois.\n\nÀ bientôt,\nMei",
      notes: 'Two reasons sequenced with « d\'abord… ensuite », then method, then difficulty. The concession « En revanche » shows a balanced view — exactly what rises above B1.'
    },

    /* ---- TASK 2 ---- */
    {
      id: 'w2-1', task: 2, level: 'B1–B2', theme: 'Technology & school',
      title: 'Article : les téléphones portables à l\'école',
      prompt: "Le magazine de votre école organise un débat sur l'interdiction du téléphone portable pendant les cours. Écrivez un article dans lequel vous donnez votre opinion et l'illustrez par des exemples. (120–150 mots)",
      plan: ['State the issue', 'Your position + argument 1 (with example)', 'Argument 2 (with example)', 'Concession: acknowledge the other side', 'Conclusion'],
      model: "Interdire le téléphone en classe : nécessaire mais insuffisant\n\nDans la plupart des collèges, l'usage du téléphone pendant les cours est désormais interdit. Il me semble que cette mesure est justifiée, mais qu'elle ne réglera pas tout.\n\nD'une part, le téléphone constitue une distraction constante : dans mon ancienne classe, plusieurs élèves perdaient le fil de la leçon parce qu'ils répondaient à des messages, ce qui perturbait toute la classe.\n\nD'autre part, la loi ne peut pas tout faire. Certes, il est utile de poser une règle claire, mais une interdiction sans éducation numérique produit des élèves qui apprennent à contourner le règlement au lieu d'apprendre à s'autodiscipliner.\n\nÀ mon sens, l'école devrait non seulement interdire l'usage en cours, mais aussi proposer des ateliers sur les usages raisonnés, afin que les jeunes puissent faire des choix éclairés.\n\nMélissa G.",
      notes: 'Structure: position → d\'une part → d\'autre part → concession (certes… mais) → conclusion. « non seulement… mais aussi » is the C1 connector you can learn once and reuse everywhere. ~160 words — cut one sentence to fit 150.'
    },
    {
      id: 'w2-2', task: 2, level: 'B1–B2', theme: 'Environment',
      title: 'Lettre : la limitation des voitures en centre-ville',
      prompt: "Votre mairie envisage d'interdire les voitures dans le centre-ville le dimanche. Le journal local lance un appel : écrivez une lettre où vous exprimez votre point de vue sur cette proposition, en donnant des arguments et des exemples. (120–150 mots)",
      plan: ['Reference the proposal', 'Your position', 'Argument 1 + example', 'Argument 2 (or concession)', 'Concrete suggestion + close'],
      model: "Monsieur le Maire,\n\nJ'ai appris que la municipalité envisageait d'interdire les voitures dans le centre le dimanche, et je souhaite vous faire part de mon soutien, nuancé de deux réserves.\n\nIl est certain qu'une telle mesure améliorerait la qualité de l'air et rendrait les rues plus agréables aux piétons. À titre d'exemple, la rue des Lilas, saturée en semaine, pourrait devenir un lieu de promenade.\n\nIl conviendrait cependant de penser aux personnes âgées et aux commerçants des quartiers excentrés : sans alternative, ils seraient les premiers pénalisés. Si la ville mettait en place un service de navette gratuit entre les parkings et le centre, le projet deviendrait réellement acceptable pour tous.\n\nJe vous remercie de l'attention que vous porterez à ces remarques et vous prie d'agréer, Monsieur le Maire, l'expression de ma considération distinguée.\n\nA. Kouassi",
      notes: 'The "soutien nuancé" pattern is the safest B2 letter: agree overall, add two caveats, propose a fix. It gives you a concession AND a solution — two high-value scoring elements.'
    },
    {
      id: 'w2-3', task: 2, level: 'B2', theme: 'Work',
      title: 'Article : le télétravail est-il un bonheur ?',
      prompt: "Le journal de votre entreprise vous demande un article sur le télétravail : selon vous, est-il un progrès ou une source de problèmes ? Justifiez votre point de vue avec des exemples concrets. (120–150 mots)",
      plan: ['Position in one line', 'Argument for', 'Argument for (2)', 'Concession: the cost', 'Resolution'],
      model: "Le télétravail : progrès à condition d'être encadré\n\nDepuis sa généralisation, le télétravail suscite des discussions passionnées. À mon sens, il constitue un progrès réel, mais un progrès qui suppose des règles.\n\nEn premier lieu, il supprime le temps de trajet, ce qui donne des heures rendues à la vie personnelle. Par ailleurs, de nombreux employés travaillent mieux au calme, sans les interruptions incessantes d'un bureau ouvert.\n\nCela dit, il ne faut pas nier ses effets négatifs. Certes, l'isolement n'est pas un problème pour tout le monde, mais les jeunes recrues y sont particulièrement exposées et apprennent moins facilement le métier. De même, la frontière entre vie professionnelle et vie privée disparaît quand le lieu de travail est aussi le lieu de repos.\n\nUn modèle mixte, où la présence est obligatoire deux jours par semaine, offrirait donc un compromis raisonnable.\n\nK. Lavoie",
      notes: 'Textbook B2: position → two arguments → concession with « cela dit » → resolution. Reuse the same skeleton for any work, technology or society topic.'
    },
    {
      id: 'w2-4', task: 2, level: 'B1–B2', theme: 'Immigration',
      title: 'Article : apprendre la langue du pays d\'accueil',
      prompt: "Vous rédigez un article pour la revue de votre association sur l'importance d'apprendre la langue du pays d'accueil. Donnez votre point de vue et illustrez-le d'exemples. (120–150 mots)",
      plan: ['Issue framing', 'Why language matters (work / integration)', 'Example or personal experience', 'Concession: language is not the only factor', 'Conclusion'],
      model: "Apprendre la langue : la clé de l'intégration\n\nArriver dans un nouveau pays, c'est d'abord se heurter à un mur de mots. À mon sens, l'apprentissage de la langue du pays d'accueil est la condition première de l'intégration.\n\nD'abord, la langue est l'accès à l'emploi : sans elle, les diplômes restent invisibles et les portes se ferment, même pour les plus qualifiés. Ensuite, elle transforme la vie quotidienne : on cesse d'avoir besoin de quelqu'un pour écrire une lettre ou pour comprendre une ordonnance.\n\nJ'ai rencontré récemment une infirmière étrangère qui, après huit mois de cours intensifs, a pu faire reconnaître son diplôme : son salaire a doublé et sa confiance, aussi.\n\nIl est évident que la langue ne suffit pas à elle seule, mais sans elle, tous les autres efforts deviennent inutiles.\n\nConcluons qu'un accompagnement linguistique gratuit dès l'arrivée serait un investissement rentable pour toute société.\n\nS. Tremblay",
      notes: 'Personal example + doubled salary = the kind of concrete detail that moves a script from B1 to B2. « Concluons que + conditionnel de politesse » is a clean closing.'
    },
    {
      id: 'w2-5', task: 2, level: 'B2', theme: 'Health',
      title: 'Article : la santé en ligne',
      prompt: "Votre journal vous demande un court article sur la consultation médicale en ligne : est-elle une solution d'avenir ? Développez votre point de vue. (120–150 mots)",
      plan: ['Position', 'Argument 1 (access)', 'Argument 2 (limits)', 'Concession / resolution'],
      model: "La téléconsultation : un progrès, pas un remède miracle\n\nDe plus en plus de patients consultent leur médecin par écran. Ce dispositif me paraît utile, à condition de ne pas le confondre avec une médecine à part entière.\n\nD'un côté, la téléconsultation règle une difficulté concrète : dans certaines régions, il faut attendre plusieurs semaines pour un rendez-vous. Pour un renouvellement d'ordonnance ou une question simple, elle épargne au patient plusieurs heures d'attente.\n\nD'un autre côté, elle limite ce qu'un médecin peut percevoir. Certes, elle est pratique, mais elle ne permet ni de palper ni d'examiner, et elle creuse un fossé entre les patients à l'aise avec le numérique et les personnes âgées, souvent les plus malades.\n\nEn définitive, la téléconsultation devrait compléter la médecine de proximité, jamais la remplacer, sous peine de créer une médecine sans contact.\n\nL. Beaulieu",
      notes: 'Balanced "d\'un côté… d\'un autre côté… en définitive" structure. Notice every abstract claim gets a concrete consequence (weeks of waiting, no examination) — that is what separates B2 from B1 prose.'
    },

    /* ---- TASK 3 ---- */
    {
      id: 'w3-1', task: 3, level: 'B2', theme: 'Immigration & perception',
      title: 'Deux documents : immigration et perception économique',
      prompt: "Document 1 : « Selon une étude récente, 65 % des personnes interrogées estiment que l'immigration est trop importante. »\nDocument 2 : « Les économistes soulignent que l'immigration contribue positivement à la croissance et compense le vieillissement de la population. »\nVous résumez les deux documents, puis vous donnez votre point de vue argumenté sur ce décalage entre perception et réalité économique. (120–180 mots)",
      plan: ['Summarise doc 1', 'Summarise doc 2', 'Name the gap/décalage', 'Your opinion with 2 arguments', 'Conclusion'],
      model: "Les deux documents qui m'ont été présentés abordent la même question sous deux angles opposés. Le premier indique qu'une majorité de personnes interrogées, à savoir 65 %, considère que l'immigration est trop importante. Le second rappelle que, du point de vue économique, l'immigration favorise la croissance et compense le vieillissement démographique.\n\nCe décalage mérite d'être expliqué. D'une part, les perceptions se construisent souvent sur des images médiatiques plutôt que sur des données. D'autre part, les bénéfices économiques sont diffus et lents, alors que les difficultés attribuées à l'immigration sont immédiatement visibles et localisées.\n\nÀ mon sens, il faut donc se garder de conclure que l'opinion publique aurait tort : mieux vaudrait rendre les chiffres accessibles, débattre publiquement des besoins du marché du travail, et reconnaître que la question posée n'est pas l'immigration en général, mais l'accroissement des flux non planifiés. C'est à cette condition que le décalage se réduira.\n\nF. Roy",
      notes: 'Nails the exact task: summarise BOTH, name the décalage, argue, conclude. Note the fallback "il faut se garder de conclure que…" — nuance that examiners reward. ~200 words: trim one sentence to land at 170.'
    },
    {
      id: 'w3-2', task: 3, level: 'B2', theme: 'Environment',
      title: 'Deux documents : responsabilité individuelle ou collective',
      prompt: "Document 1 : « Chaque citoyen peut réduire son empreinte en triant ses déchets et en limitant ses trajets en voiture. »\nDocument 2 : « Les experts rappellent que l'essentiel des émissions dépend d'une poignée d'entreprises et d'infrastructures. »\nVous comparez ces deux points de vue et vous prenez position. (120–180 mots)",
      plan: ['Summarise both', 'What separates them', 'Your position', 'Concession to the other side', 'Conclusion'],
      model: "Les deux documents traitent de la responsabilité en matière d'environnement. Le premier soutient que chaque citoyen peut agir par des gestes quotidiens, comme le tri des déchets. Le second rappelle que l'essentiel des émissions provient d'un nombre restreint d'entreprises et d'infrastructures.\n\nCes deux points de vue ne sont pas contradictoires, mais ils ne portent pas sur le même niveau : l'un s'adresse aux comportements individuels, l'autre aux structures.\n\nPour ma part, je considère que la responsabilité collective doit passer en premier, car ce sont les décisions industrielles et les choix de transport qui déterminent l'essentiel des émissions. Cela ne dispense pas les individus d'agir, mais nier leur effort serait absurde ; en revanche, on ne peut pas demander à un citoyen de compenser à lui seul ce que les infrastructures produisent.\n\nEn conclusion, si l'on veut des résultats, il faut combiner les deux : des règles contraignantes pour les plus gros émetteurs et une information claire pour les citoyens.\n\nM. Alvarez",
      notes: 'The "these two views do not apply to the same level" move is the highest-value answer pattern in Task 3: it shows you can reconcile rather than merely oppose. Always concede the side you reject, explicitly.'
    },
    {
      id: 'w3-3', task: 3, level: 'B2', theme: 'Technology',
      title: 'Deux documents : l\'IA et l\'emploi',
      prompt: "Document 1 : « L'intelligence artificielle supprimera des millions d'emplois peu qualifiés. »\nDocument 2 : « L'histoire des technologies montre que les machines créent autant d'emplois qu'elles en détruisent. »\nRésumez les deux documents et donnez votre opinion argumentée. (120–180 mots)",
      plan: ['Summarise both', 'Identify the disagreement', 'Your position', 'Concrete example', 'Concession + conclusion'],
      model: "Les deux documents portent sur les effets de l'intelligence artificielle sur l'emploi. Le premier alarme : l'IA supprimera des millions de postes peu qualifiés. Le second se veut rassurant, rappelant que les révolutions techniques passées ont autant créé d'emplois qu'elles en ont détruit.\n\nLe désaccord porte moins sur les faits que sur le rythme : les deux textes décrivent le même mouvement, mais l'un insiste sur la vitesse des destructions, l'autre sur la capacité d'adaptation.\n\nÀ mon avis, la comparaison historique est rassurante à long terme, mais elle ne dit rien du court terme, qui est précisément la durée d'une vie professionnelle. Les emplois créés exigent souvent des compétences que les salariés concernés n'ont pas : un ancien agent de saisie ne devient pas automatiquement technicien. Certes, la reconversion est possible, mais elle suppose une formation massive et un accompagnement réel.\n\nEn définitive, le risque n'est pas la disparition du travail, mais l'apparition d'un chômage de transition, si l'on ne prépare pas cette reconversion.\n\nD. Nakamura",
      notes: 'Strong analysis: "the disagreement is not about facts but timing". Then a concrete worker example. This is the level that earns NCLC 8–9 in writing.'
    },
    {
      id: 'w3-4', task: 3, level: 'B2', theme: 'Education',
      title: 'Deux documents : les notes à l\'école',
      prompt: "Document 1 : « Les notes permettent de mesurer les acquis et de motiver les élèves. »\nDocument 2 : « Les notes créent un stress inutile et classent les enfants dès l'enfance. »\nRésumez les deux documents, puis exprimez votre point de vue. (120–180 mots)",
      plan: ['Summarise both', 'Your stance', 'Argument + example', 'Concession', 'Conclusion'],
      model: "Les deux documents s'opposent sur l'évaluation chiffrée à l'école. Le premier défend les notes, qui serviraient à mesurer les acquis et à motiver. Le second les juge néfastes, car elles généreraient du stress et hiérarchiseraient les enfants.\n\nÀ mon sens, le problème n'est pas la note en elle-même, mais son usage. Lorsqu'elle sert uniquement à classer, elle décourage les élèves moyens, qui ont le sentiment de ne plus progresser. En revanche, employée pour indiquer ce qui reste à travailler, l'évaluation est utile : c'est ce que je constate quand un enseignant commente une copie plutôt que d'y inscrire seulement un chiffre.\n\nIl est vrai que la compétition scolaire pèse sur les plus fragiles, et je comprends la critique du second document. Mais supprimer toute évaluation ne ferait que déplacer la difficulté : les élèves se retrouveraient sans repères à l'entrée de l'université.\n\nEn conclusion, il faudrait conserver l'évaluation tout en en changeant la fonction : mesurer la progression davantage que le classement.\n\nP. Dubois",
      notes: 'Reframing "the problem is not X but the use of X" + a real-world example ("commenting a copy rather than only writing a number"). Very reusable for education, health and technology topics.'
    },
    {
      id: 'w3-5', task: 3, level: 'B2', theme: 'City life',
      title: 'Deux documents : habiter en ville ou à la campagne',
      prompt: "Document 1 : « La ville offre les emplois, les services et les transports. »\nDocument 2 : « La campagne offre l'espace, le calme et un coût de la vie réduit. »\nRésumez les deux documents, puis donnez votre opinion argumentée. (120–180 mots)",
      plan: ['Summarise both', 'Your position', '2 arguments', 'Concession', 'Conclusion'],
      model: "Les deux documents présentent les avantages de deux lieux de vie. Le premier énumère les attraits de la ville : emplois, services, transports. Le second vante la campagne : espace, calme, coût de la vie réduit.\n\nCes deux textes décrivent des aspirations légitimes, mais ils omettent une donnée essentielle : le choix dépend rarement de la préférence seule. À mon sens, l'argument décisif reste l'emploi ; or, les postes qualifiés demeurent concentrés dans les grandes agglomérations.\n\nJe connais plusieurs couples qui se sont installés à la campagne après la généralisation du télétravail. Leur expérience confirme à la fois l'espace gagné et la difficulté nouvelle : l'accès aux soins, souvent, exige une heure de route. Ce compromis illustre bien la limite du second document.\n\nCertes, la ville reste plus coûteuse, et je ne nie pas son stress. Mais tant que les services et les employeurs n'iront pas à la campagne, celui qui a un projet professionnel a intérêt à vivre en ville.\n\nEn définitive, la question n'est pas de savoir quel lieu est meilleur, mais ce que l'on est prêt à sacrifier.\n\nC. Béranger",
      notes: 'Closes by rejecting the either/or framing — a strong B2/C1 move. Also names a real trade-off (healthcare access) instead of only listing clichés.'
    },
    {
      id: 'w3-6', task: 3, level: 'B2', theme: 'Social media',
      title: 'Deux documents : les réseaux sociaux et l\'information',
      prompt: "Document 1 : « Les réseaux sociaux permettent à chacun d'accéder à l'information en temps réel. »\nDocument 2 : « Ils favorisent la diffusion de fausses nouvelles et la polarisation des opinions. »\nRésumez les deux documents et donnez votre point de vue. (120–180 mots)",
      plan: ['Summarise both', 'Your position', 'Argument + example', 'Concession', 'Conclusion'],
      model: "Les deux documents évoquent le rôle des réseaux sociaux dans l'information. Le premier souligne leur capacité à donner accès à l'actualité en temps réel. Le second insiste sur leurs effets pervers : circulation de fausses nouvelles et radicalisation des opinions.\n\nJe partage plutôt la seconde inquiétude, sans nier la première. La rapidité décrite par le document 1 est réelle, mais elle n'est accompagnée d'aucun filtre : un contenu faux se diffuse dans les mêmes délais qu'une information vérifiée, et souvent plus vite, parce qu'il est plus émouvant.\n\nUn exemple simple en témoigne : pendant la dernière campagne électorale, une rumeur sur un scrutin local a circulé pendant deux jours avant d'être démentie, alors que le démenti, lui, a été très peu partagé. La réputation fonctionne mieux que la vérification.\n\nCertes, ce n'est pas le réseau qui ment, mais son fonctionnement amplifie ce qui choque. En conclusion, il me paraît nécessaire non pas d'interdire ces plateformes, mais d'enseigner dès le collège à vérifier une source.\n\nT. Sauvé",
      notes: 'Names the mechanism ("the rumor travels faster because it is more emotional") rather than repeating the prompt. Concrete anecdote + accurate concession ("the network doesn\'t lie, its mechanics amplify") = exactly what the rubric calls "argumentation nuancée".'
    }
  ]
};
