/* ============================================================
   data/reading.js — TCF Canada reading seed sets
   Format notes: 39 MCQ in 60 minutes ≈ 90 seconds per item.
   Level climbs A1 → B2 across the set. Techniques: find the evidence
   sentence, eliminate options that over-reach, never leave a blank.
   ============================================================ */
window.DATA_READING = {
  note: 'Seed sets mirroring the TCF Canada reading progression: signs and notices first, then practical texts, then argumentative articles.',
  sets: [
    {
      id: 'rea-a', title: 'Set A · A1 → B1', level: 'A1–B1', blurb: 'Notices, messages and short practical texts.',
      items: [
        {
          id: 'ra1', level: 'A1', type: 'notice',
          doc: { title: 'Appartement à louer', text: "Appartement de deux pièces, 45 m², au troisième étage avec ascenseur.\nLibre à partir du 1er septembre. Loyer : 780 € par mois, charges comprises.\nÀ dix minutes à pied du métro. Téléphonez au 06 12 34 56 78." },
          q: 'Que comprendre des charges ?',
          opts: ['Elles sont payées en plus du loyer', 'Elles sont déjà comprises dans le loyer', 'Elles sont remboursées chaque mois', 'Elles ne sont pas précisées'],
          a: 1,
          why: '« charges comprises » is the evidence. The word « comprises » (included) attaches to the rent.'
        },
        {
          id: 'ra2', level: 'A1', type: 'notice',
          doc: { title: 'À la bibliothèque', text: "Règlement : les livres doivent être rendus dans un délai de trois semaines. Passé ce délai, une amende de 0,50 € par jour et par livre s'applique. Les étudiants peuvent emprunter cinq livres à la fois." },
          q: 'Que se passe-t-il si un livre est rendu après le délai ?',
          opts: ['Il faut le racheter', 'On paie une amende pour chaque jour de retard', 'On ne peut plus emprunter', 'Rien n\'est prévu'],
          a: 1,
          why: '« une amende de 0,50 € par jour et par livre s\'applique ». Note « par jour » — the fine accumulates.'
        },
        {
          id: 'ra3', level: 'A2', type: 'message',
          doc: { title: 'SMS de Nadia', text: "Salut ! Je ne pourrai pas venir au dîner ce soir, ma fille est malade. Est-ce qu'on peut décaler à samedi ? Désolée, je préviens trop tard." },
          q: 'Pourquoi Nadia annule-t-elle ?',
          opts: ['Parce qu\'elle a un autre dîner', 'Parce que sa fille est malade', 'Parce qu\'elle travaille', 'Parce qu\'elle a oublié'],
          a: 1,
          why: '« ma fille est malade » is the stated reason. The proposed new date is samedi — read the question carefully if it asks when rather than why.'
        },
        {
          id: 'ra4', level: 'A2', type: 'notice',
          doc: { title: 'Affichage de la piscine', text: "Horaires pendant les vacances scolaires : ouverture de 10 h à 19 h du lundi au vendredi. Le bassin extérieur reste fermé pour travaux jusqu'à nouvel ordre. Les enfants de moins de huit ans doivent être accompagnés d'un adulte." },
          q: 'Que doit faire un enfant de six ans qui veut se baigner ?',
          opts: ['Rester dans le petit bassin', 'Être accompagné d\'un adulte', 'Venir après 19 h', 'Attendre la fin des travaux'],
          a: 1,
          why: '« les enfants de moins de huit ans doivent être accompagnés d\'un adulte ». The closure of the outdoor pool is a different piece of information.'
        },
        {
          id: 'ra5', level: 'A2', type: 'message',
          doc: { title: 'Courriel', text: "Madame, Monsieur,\nNous avons bien reçu votre demande de remboursement du 12 mars. Afin de la traiter, nous avons besoin d'une copie de votre facture ainsi que de votre numéro de carte bancaire.\nCordialement,\nLe service client" },
          q: 'Que demande le service client ?',
          opts: ['De renvoyer la demande par courrier', 'De fournir une facture et un numéro de carte', 'D\'annuler la demande', 'De payer un frais de dossier'],
          a: 1,
          why: 'The list after « nous avons besoin de » gives both items. « ainsi que » = as well as.'
        },
        {
          id: 'ra6', level: 'B1', type: 'article',
          doc: { title: 'Une ville teste la gratuité des bus', text: "Depuis le 1er janvier, les habitants de la ville peuvent utiliser les bus gratuitement le week-end. La municipalité espère convaincre les automobilistes d'abandonner leur voiture pour les loisirs. Certains commerçants du centre redoutent cependant que leurs clients ne viennent plus en voiture depuis les quartiers extérieurs." },
          q: 'Quel est l\'objectif de cette mesure ?',
          opts: ['Réduire le prix de l\'essence', 'Encourager l\'usage des bus le week-end', 'Supprimer les voitures en semaine', 'Aider les commerçants du centre-ville'],
          a: 1,
          why: '« espère convaincre les automobilistes d\'abandonner leur voiture » = encourage bus use. The commerçants\' worry is a consequence, not the aim of the measure.'
        },
        {
          id: 'ra7', level: 'B1', type: 'article',
          doc: { title: 'Dormir pour mieux apprendre', text: "Des chercheurs ont demandé à un groupe d'étudiants d'apprendre une liste de mots le soir, puis de se coucher. Le lendemain matin, ces étudiants se souvenaient de deux fois plus de mots que ceux qui avaient révisé pendant la journée. Le sommeil consolide la mémoire, expliquent les auteurs." },
          q: 'Que montre cette étude ?',
          opts: ['Les étudiants travaillent mieux le matin', 'Dormir après avoir appris aide à retenir', 'Il faut apprendre par cœur le soir', 'Les listes de mots sont trop difficiles'],
          a: 1,
          why: '« Le sommeil consolide la mémoire » is the finding. The morning group did better *because* they slept afterwards — the sequence matters.'
        },
        {
          id: 'ra8', level: 'B1', type: 'message',
          doc: { title: 'Note d\'information interne', text: "À compter du mois prochain, les demandes de congés devront être déposées au moins trois semaines avant la date de départ. Les demandes déposées plus tard ne seront acceptées que dans des cas exceptionnels, après validation du responsable d'équipe." },
          q: 'Que se passe-t-il si une demande est déposée deux semaines avant ?',
          opts: ['Elle est automatiquement acceptée', 'Elle n\'est acceptée qu\'exceptionnellement', 'Elle est refusée systématiquement', 'Elle doit être déposée auprès de la direction'],
          a: 1,
          why: '« déposées plus tard ne seront acceptées que dans des cas exceptionnels ». « que » + ne restricts: only in exceptional cases, not never.'
        },
        {
          id: 'ra9', level: 'B1', type: 'article',
          doc: { title: 'Les jeunes et la lecture', text: "Contrairement aux idées reçues, une récente enquête révèle que les 15-25 ans lisent autant que leurs aînés, mais sur des écrans. Le roman papier résiste pourtant sur les longs trajets et dans les bibliothèques, qui ont vu leurs inscriptions augmenter de 8 % en deux ans." },
          q: 'Quelle idée reçue l\'enquête remet-elle en cause ?',
          opts: ['Les jeunes lisent moins que les adultes', 'Les bibliothèques sont vides d\'étudiants', 'Le roman papier ne se vend plus', 'Les écrans font baisser le niveau de lecture'],
          a: 0,
          why: '« Contrairement aux idées reçues… les 15-25 ans lisent autant que leurs aînés » — the survey contradicts the common claim. This is the exact target of a typical "idée reçue" question.'
        },
        {
          id: 'ra10', level: 'B1', type: 'article',
          doc: { title: 'Le télétravail, un bilan mitigé', text: "Trois ans après sa généralisation, le télétravail fait l'objet d'évaluations contrastées. Si les employés plébiscitent la réduction des trajets, la plupart des responsables constatent que la transmission écrite de consignes exige des équipes plus autonomes. Les entreprises qui ont retenu un modèle hybride sont les moins nombreuses à déclarer un recul de la productivité." },
          q: 'Selon le texte, quel modèle semble le plus favorable à la productivité ?',
          opts: ['Le travail entièrement à distance', 'Le travail entièrement en bureau', 'Le modèle hybride', 'Aucun modèle ne se distingue'],
          a: 2,
          why: '« Les entreprises qui ont retenu un modèle hybride sont les moins nombreuses à déclarer un recul de la productivité ». The comparison is nuanced — take care to answer what is asked (the productivity question), not the employees\' preference.'
        },
        {
          id: 'ra11', level: 'B1', type: 'article',
          doc: { title: 'Une pétition contre les trottinettes', text: "Plusieurs associations de piétons réclament l'interdiction des trottinettes électriques sur les trottoirs, qui, selon elles, mettent en danger les personnes âgées. Les utilisateurs répondent qu'ils n'ont pas d'autre espace dédié et demandent la création de pistes cyclables élargies." },
          q: 'Que demandent les utilisateurs de trottinettes ?',
          opts: ['L\'interdiction des voitures en ville', 'La création de pistes cyclables plus larges', 'La gratuité des trottinettes', 'La fermeture des trottoirs'],
          a: 1,
          why: '« demandent la création de pistes cyclables élargies » — the exact object of the users\' request. « répondent que » signals the opposing side in the same paragraph.'
        },
        {
          id: 'ra12', level: 'B1', type: 'article',
          doc: { title: 'Le retour du train de nuit', text: "Lancé il y a deux ans, le train de nuit reliant Paris à Marseille affiche un taux d'occupation de 85 %. Devant ce succès, deux nouvelles lignes devraient ouvrir l'an prochain, malgré des critiques persistantes sur le confort des wagons et sur la ponctualité des horaires." },
          q: 'Pourquoi deux nouvelles lignes vont-elles ouvrir ?',
          opts: ['Parce que le train de nuit est très utilisé', 'Parce que les wagons ont été rénovés', 'Parce que les horaires se sont améliorés', 'Parce que les billets sont plus chers'],
          a: 0,
          why: '« Devant ce succès » + 85 % occupancy. The criticisms are concessions (malgré) and do not explain the opening.'
        }
      ]
    },
    {
      id: 'rea-b', title: 'Set B · B1 → B2', level: 'B1–B2', blurb: 'Argumentative texts — inference, position and nuance.',
      items: [
        {
          id: 'rb1', level: 'B1', type: 'article',
          doc: { title: 'Faut-il interdire les téléphones à l\'école ?', text: "Depuis la rentrée, l'usage du téléphone est interdit dans les écoles et les collèges. Les enseignants y voient un retour de l'attention en classe. Des parents, en revanche, regrettent de ne plus pouvoir joindre leur enfant pendant la journée, notamment en cas de retard ou d'imprévu." },
          q: 'Quelle est la préoccupation des parents ?',
          opts: ['Ils craignent une baisse des résultats', 'Ils souhaitent pouvoir contacter leur enfant en cas de besoin', 'Ils trouvent le téléphone utile pour les cours', 'Ils veulent interdire les téléphones dans toute la ville'],
          a: 1,
          why: '« de ne plus pouvoir joindre leur enfant pendant la journée, notamment en cas de retard ou d\'imprévu ». « ne plus pouvoir joindre » = no longer able to reach.'
        },
        {
          id: 'rb2', level: 'B1', type: 'article',
          doc: { title: 'Le bénévolat chez les jeunes', text: "Nos deux aînés ont-ils vraiment le temps de s'engager ? Une étude récente répond : oui, mais autrement. Ils préfèrent des engagements ponctuels, sur un week-end ou une semaine, aux associations traditionnelles qui demandaient un suivi de plusieurs mois." },
          q: 'Comment les jeunes s\'engagent-ils aujourd\'hui ?',
          opts: ['Dans des associations traditionnelles', 'De manière ponctuelle et sur de courtes durées', 'Ils ne s\'engagent plus du tout', 'Toujours pour plusieurs mois'],
          a: 1,
          why: '« préfèrent des engagements ponctuels, sur un week-end ou une semaine, aux associations traditionnelles ». The comparison « … aux … » tells you what they reject.'
        },
        {
          id: 'rb3', level: 'B2', type: 'article',
          doc: { title: 'Immigration : les chiffres et les perceptions', text: "Les enquêtes d'opinion montrent une surestimation régulière de la part de la population immigrée : les Français l'estiment en moyenne à 35 %, alors qu'elle avoisine 10 %. Pourtant, l'emploi et le vieillissement de la population ne pourront être maintenus sans apport migratoire, soulignent les démographes." },
          q: 'Que révèle le texte sur la perception du public ?',
          opts: ['Le public sous-estime la part des immigrés', 'Le public la surestime nettement', 'Le public connaît le chiffre exact', 'Le public refuse de répondre aux enquêtes'],
          a: 1,
          why: '« une surestimation régulière… estiment à 35 % alors qu\'elle avoisine 10 % ». Three times higher = a gross overestimate. « alors que » contrasts perceived and real figures.'
        },
        {
          id: 'rb4', level: 'B2', type: 'article',
          doc: { title: 'Sécurité routière : la limitation à 80 km/h', text: "La réduction de la vitesse maximale sur les routes secondaires a fait baisser la mortalité de 12 % là où elle a été appliquée. Les détracteurs rappellent toutefois que ces routes ne représentent qu'une part minoritaire des accidents et que l'essentiel du retard français se situe en zone urbaine." },
          q: 'Quelle est la nuance apportée par les détracteurs ?',
          opts: ['La mesure est totalement inefficace', 'Les accidents se concentrent surtout en ville', 'Les routes secondaires sont trop dangereuses', 'La vitesse n\'est pas liée aux accidents'],
          a: 1,
          why: '« l\'essentiel du retard français se situe en zone urbaine » — the criticism is about where the problem really is, not about denying the 12 % drop. « toutefois » marks the turn.'
        },
        {
          id: 'rb5', level: 'B2', type: 'article',
          doc: { title: 'Le droit à la déconnection', text: "La loi française reconnaît depuis 2017 un droit à la déconnexion : les salariés ne sont pas tenus de répondre aux courriels professionnels en dehors de leurs horaires de travail. Dans les faits, son application reste très inégale selon les entreprises, et peu de salariés osent refuser de répondre à un manager avant 22 heures." },
          q: 'Que dit le texte sur l\'application de cette loi ?',
          opts: ['Elle est appliquée partout', 'Elle est appliquée de manière très variable', 'Elle n\'existe pas en France', 'Elle s\'applique uniquement aux cadres'],
          a: 1,
          why: '« son application reste très inégale selon les entreprises ». « Dans les faits » often signals a gap between the rule and reality — a favourite B2 question target.'
        },
        {
          id: 'rb6', level: 'B2', type: 'article',
          doc: { title: 'Les villes moyennes, nouvel eldorado ?', text: "Après dix ans de métropolisation, les villes moyennes attirent de nouveau. Le télétravail a rendu leur offre de logements accessibles crédible face à l'explosion des loyers dans les grandes agglomérations. Les maires, attentifs à ces arrivées, doivent désormais résoudre une équation difficile : accueillir sans uniformiser." },
          q: 'Quel est le principal facteur de ce nouvel essor ?',
          opts: ['Le prix des transports', 'Le développement du télétravail', 'La fermeture des usines', 'L\'augmentation des salaires'],
          a: 1,
          why: '« Le télétravail a rendu leur offre… crédible » — that is the cause. The mayors\' dilemma is the closing idea, not the cause.'
        },
        {
          id: 'rb7', level: 'B2', type: 'article',
          doc: { title: 'L\'IA dans les salles de classe', text: "L'intelligence artificielle générative inquiète les enseignants. Si elle facilite la préparation des cours, elle pose la question de l'authenticité des travaux rendus. Plusieurs universités ont adopté une solution intermédiaire : autoriser l'outil, mais exiger un compte rendu des étapes de la recherche." },
          q: 'Quelle est la position de ces universités ?',
          opts: ['Elles interdisent totalement l\'IA', 'Elles l\'autorisent à condition que le processus soit explicité', 'Elles imposent l\'usage de l\'IA', 'Elles n\'ont pas pris de décision'],
          a: 1,
          why: '« autoriser l\'outil, mais exiger un compte rendu » — a middle path. « une solution intermédiaire » is the signpost.'
        },
        {
          id: 'rb8', level: 'B2', type: 'article',
          doc: { title: 'Le logement étudiant', text: "La pénurie de logements étudiants s'aggrave dans les grandes villes. Les résidences universitaires ne couvrent qu'un étudiant sur dix, et les loyers privés ont progressé deux fois plus vite que l'inflation. Les collectivités locales, qui n'ont qu'une compétence limitée en la matière, réclament un plan national." },
          q: 'Pourquoi les collectivités réclament-elles un plan national ?',
          opts: ['Parce qu\'elles manquent de compétences sur ce sujet', 'Parce qu\'elles veulent construire des résidences', 'Parce qu\'elles refusent les étudiants', 'Parce que les loyers baissent'],
          a: 0,
          why: '« qui n\'ont qu\'une compétence limitée en la matière » — the justification. « en la matière » refers back to housing. This type of question rewards understanding the relative clause, not just the main clause.'
        },
        {
          id: 'rb9', level: 'B2', type: 'article',
          doc: { title: 'La médecine de village', text: "Face à la pénurie de médecins, plusieurs communes rurales ont créé des maisons de santé financées sur leur budget propre. Les praticiens y sont salariés et non libéraux, ce qui attire de jeunes diplômés rebutés par la gestion d'un cabinet. Les syndicats de médecins libéraux dénoncent, eux, une médecine \"à deux vitesses\"." },
          q: 'Pourquoi de jeunes médecins acceptent-ils ces postes ?',
          opts: ['Ils sont mieux payés qu\'en ville', 'Ils n\'ont pas à gérer un cabinet', 'Ils refusent le salariat', 'Ils veulent quitter la France'],
          a: 1,
          why: '« rebutés par la gestion d\'un cabinet » = put off by running a practice. « salariés et non libéraux » is the structural difference that removes that burden.'
        },
        {
          id: 'rb10', level: 'B2', type: 'article',
          doc: { title: 'Les français et le travail', text: "Contrairement à un cliché tenace, les Français ne travaillent pas moins que leurs voisins européens : leur durée annuelle de travail est comparable. Ce qui diffère, c'est la répartition : moins d'heures par semaine, mais plus de semaines travaillées, et une proportion plus faible d'emplois à temps partiel subi." },
          q: 'Sur quoi porte la différence entre la France et ses voisins ?',
          opts: ['Sur le nombre d\'heures travaillées par an', 'Sur la répartition de ces heures', 'Sur le niveau des salaires', 'Sur le nombre de congés payés'],
          a: 1,
          why: '« Ce qui diffère, c\'est la répartition ». The first sentence rules out the total-hours hypothesis — an explicit denial followed by the real answer.'
        },
        {
          id: 'rb11', level: 'B2', type: 'article',
          doc: { title: 'Vieillissement et dépendance', text: "Le nombre de personnes âgées dépendantes doublera d'ici 2060. Or, le financement de l'allocation personnalisée d'autonomie repose aujourd'hui sur les départements, dont les dépenses augmentent plus vite que les recettes. Plusieurs rapports recommandent d'inscrire la dépendance dans une branche de la Sécurité sociale, comme la maladie ou la retraite." },
          q: 'Quelle réforme est recommandée ?',
          opts: ['Supprimer l\'allocation existante', 'Financer la dépendance via la Sécurité sociale', 'Augmenter l\'âge de la retraite', 'Confier la dépense aux communes'],
          a: 1,
          why: '« recommANDENT d\'inscrire la dépendance dans une branche de la Sécurité sociale ». Note the current arrangement (départements) in the previous sentence — the question tests whether you can separate the current system from the proposed one.'
        },
        {
          id: 'rb12', level: 'B2', type: 'article',
          doc: { title: 'Crise du recrutement', text: "Dans la restauration, les employeurs peinent à recruter. La profession admet aujourd'hui que la question des horaires, longtemps taboue, est devenue centrale : les candidats refusent les coupures entre midi et soir et les semaines de six jours. Certains ont déjà adopté la semaine de quatre jours, avec des résultats jugés encourageants sur la fidélisation." },
          q: 'Que reconnaissent désormais les employeurs ?',
          opts: ['Que les salaires sont trop élevés', 'Que les horaires sont devenus un obstacle au recrutement', 'Que les candidats manquent de formation', 'Que le secteur attire trop de monde'],
          a: 1,
          why: '« la question des horaires, longtemps taboue, est devenue centrale ». « longtemps taboue » = previously unmentioned — the word « désormais » signals the change of position.'
        }
      ]
    }
  ]
};
