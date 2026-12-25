/* ============================================================
   data/listening.js — TCF Canada listening seed sets
   Format notes: audio is played ONCE, the question appears AFTER the
   clip, questions climb A1 → B2. Transcripts included (hidden by default).
   Each item: id, level, type, say (spoken line), transcript, q, opts[4], a, why
   ============================================================ */
window.DATA_LISTENING = {
  note: 'Seed sets written to mirror the TCF Canada item types: identifying the situation, detail, speaker intent and inference. The real exam is 39 items in 35 minutes.',
  sets: [
    {
      id: 'lis-a', title: 'Set A · A1 → B1', level: 'A1–B1', blurb: 'Start here. Everyday situations, announcements, short exchanges.',
      items: [
        {
          id: 'a1', level: 'A1', type: 'detail',
          say: "Bonjour, je m'appelle Camille et j'ai vingt-cinq ans. J'habite à Montréal depuis deux ans.",
          transcript: "Bonjour, je m'appelle Camille et j'ai vingt-cinq ans. J'habite à Montréal depuis deux ans.",
          q: 'Quel âge a Camille ?',
          opts: ['Deux ans', 'Vingt-cinq ans', 'Dix-neuf ans', 'Vingt-deux ans'],
          a: 1,
          why: '« j\'ai vingt-cinq ans » = the number after avoir gives the age. « depuis deux ans » is how long she has lived in Montréal — a classic distractor.'
        },
        {
          id: 'a2', level: 'A1', type: 'detail',
          say: "Le magasin est ouvert du lundi au samedi, de neuf heures à dix-huit heures. Le dimanche, c'est fermé.",
          transcript: "Le magasin est ouvert du lundi au samedi, de neuf heures à dix-huit heures. Le dimanche, c'est fermé.",
          q: 'Quand le magasin est-il fermé ?',
          opts: ['Le lundi matin', 'Après dix-huit heures', 'Le dimanche', 'Le samedi soir'],
          a: 2,
          why: '« Le dimanche, c\'est fermé » states the closure directly. « Après dix-huit heures » is true but not what the question asks — read the question word carefully.'
        },
        {
          id: 'a3', level: 'A1', type: 'intent',
          say: "Attention, le train à destination de Lyon partira voie douze avec dix minutes de retard.",
          transcript: "Attention, le train à destination de Lyon partira voie douze avec dix minutes de retard.",
          q: 'Que doivent faire les voyageurs pour Lyon ?',
          opts: ['Changer de train', 'Aller voie douze et attendre', 'Partir immédiatement', 'Acheter un autre billet'],
          a: 1,
          why: 'The announcement gives two facts: platform 12 and a ten-minute delay. Both together mean: go to the platform and wait. « Partir immédiatement » contradicts the delay.'
        },
        {
          id: 'a4', level: 'A2', type: 'intent',
          say: "Tu peux me rappeler ce soir ? Je finis le travail à dix-neuf heures, donc après vingt heures je suis chez moi.",
          transcript: "Tu peux me rappeler ce soir ? Je finis le travail à dix-neuf heures, donc après vingt heures je suis chez moi.",
          q: 'Que demande la personne ?',
          opts: ['De venir chez elle ce soir', 'De la rappeler après vingt heures', 'De l\'attendre à son travail', 'De lui envoyer un message à dix-neuf heures'],
          a: 1,
          why: '« Tu peux me rappeler » = can you call me back. The time is derived: she finishes at 19:00 and is home after 20:00 — so call after 20:00. This is a typical two-step inference item.'
        },
        {
          id: 'a5', level: 'A2', type: 'detail',
          say: "Il fait très beau ce week-end, mais les températures vont baisser à partir de mardi.",
          transcript: "Il fait très beau ce week-end, mais les températures vont baisser à partir de mardi.",
          q: 'Quel temps fera-t-il mardi ?',
          opts: ['Il fera plus chaud', 'Il fera plus froid', 'Il pleuvra beaucoup', 'Il neigera'],
          a: 1,
          why: '« les températures vont baisser » = it will get colder. « à partir de mardi » tells you when the change starts. No rain or snow is mentioned.'
        },
        {
          id: 'a6', level: 'A2', type: 'gist',
          say: "Bonjour, je voudrais réserver une table pour quatre personnes, vendredi soir, vers vingt heures. C'est possible ?",
          transcript: "Bonjour, je voudrais réserver une table pour quatre personnes, vendredi soir, vers vingt heures. C'est possible ?",
          q: 'Dans quel endroit cette conversation a-t-elle lieu ?',
          opts: ['À la gare', 'Au restaurant', 'À la banque', 'Chez le médecin'],
          a: 1,
          why: '« réserver une table pour quatre personnes » is the giveaway. Situation-identification items are the first questions on the real test — they are the easiest points, so never lose them.'
        },
        {
          id: 'a7', level: 'B1', type: 'inference',
          say: "Franchement, je ne m'attendais pas à ce que le déménagement soit si épuisant. On a passé trois jours à faire les cartons et il y a encore des choses à trier.",
          transcript: "Franchement, je ne m'attendais pas à ce que le déménagement soit si épuisant. On a passé trois jours à faire les cartons et il y a encore des choses à trier.",
          q: 'Qu\'est-ce que la personne exprime ?',
          opts: ['Elle est contente d\'avoir terminé', 'Le déménagement a été plus fatigant que prévu', 'Elle cherche quelqu\'un pour l\'aider', 'Elle a annulé son déménagement'],
          a: 1,
          why: '« je ne m\'attendais pas à ce que… soit si épuisant » = surprise + fatigue. The three days of boxes supports it. She is not asking for help — no request is made.'
        },
        {
          id: 'a8', level: 'B1', type: 'detail',
          say: "Mesdames, messieurs, à partir du mois prochain, la bibliothèque municipale fermera ses portes à dix-huit heures en semaine et restera ouverte jusqu'à vingt heures le jeudi.",
          transcript: "Mesdames, messieurs, à partir du mois prochain, la bibliothèque municipale fermera ses portes à dix-huit heures en semaine et restera ouverte jusqu'à vingt heures le jeudi.",
          q: 'Quel jour la bibliothèque ferme-t-elle le plus tard ?',
          opts: ['Le lundi', 'Le jeudi', 'Le samedi', 'Tous les jours'],
          a: 1,
          why: '« en semaine » = 18:00, « le jeudi » = 20:00. Two different times in one sentence — note which one attaches to which day.'
        },
        {
          id: 'a9', level: 'B1', type: 'intent',
          say: "Depuis que je vais au travail à vélo, je mets vingt minutes au lieu de quarante en voiture, et je ne cherche plus de place pour stationner. Le seul problème, c'est quand il pleut.",
          transcript: "Depuis que je vais au travail à vélo, je mets vingt minutes au lieu de quarante en voiture, et je ne cherche plus de place pour stationner. Le seul problème, c'est quand il pleut.",
          q: 'Pourquoi cette personne a-t-elle changé de moyen de transport ?',
          opts: ['Parce que sa voiture est en panne', 'Parce que le vélo lui fait gagner du temps', 'Parce que l\'essence est trop chère', 'Parce que son médecin le lui a conseillé'],
          a: 1,
          why: '« vingt minutes au lieu de quarante » = time saved. « Le seul problème, c\'est quand il pleut » is a concession, not the reason. Watch for the distractor that sounds plausible but is never stated.'
        },
        {
          id: 'a10', level: 'B1', type: 'intent',
          say: "Bonjour, c'est la librairie Dupont. Je vous appelle au sujet de la commande que vous avez passée lundi. Elle est arrivée, mais il y a eu une erreur : nous avons reçu deux exemplaires du même titre. Pouvez-vous nous rappeler pour nous dire ce que vous préférez ?",
          transcript: "Bonjour, c'est la librairie Dupont. Je vous appelle au sujet de la commande que vous avez passée lundi. Elle est arrivée, mais il y a eu une erreur : nous avons reçu deux exemplaires du même titre. Pouvez-vous nous rappeler pour nous dire ce que vous préférez ?",
          q: 'Pourquoi la librairie appelle-t-elle ?',
          opts: ['Pour annoncer que la commande est arrivée', 'Pour signaler une erreur et demander une décision', 'Pour proposer une réduction', 'Pour annuler la commande'],
          a: 1,
          why: 'The order HAS arrived (that is the background), but the purpose of the call is the error plus « Pouvez-vous nous rappeler » — the textbook pattern: problem → request.'
        },
        {
          id: 'a11', level: 'B2', type: 'inference',
          say: "Dans cette ville, la mairie a décidé d'interdire la circulation automobile dans le centre un dimanche par mois. Les commerçants du centre-ville sont partagés : certains redoutent une baisse de clientèle, d'autres y voient l'opportunité d'attirer une nouvelle clientèle, à pied, plus locale.",
          transcript: "Dans cette ville, la mairie a décidé d'interdire la circulation automobile dans le centre un dimanche par mois. Les commerçants du centre-ville sont partagés : certains redoutent une baisse de clientèle, d'autres y voient l'opportunité d'attirer une nouvelle clientèle, à pied, plus locale.",
          q: 'Que peut-on dire de l\'attitude des commerçants ?',
          opts: ['Ils sont tous opposés à la mesure', 'Ils sont tous favorables à la mesure', 'Ils ont des avis divergents', 'Ils n\'ont pas été informés'],
          a: 2,
          why: '« partagés : certains redoutent… d\'autres y voient… » = divided opinions. Two-sided statements like « les avis sont partagés », « certains… d\'autres… » are a favourite B2 question target.'
        },
        {
          id: 'a12', level: 'B2', type: 'inference',
          say: "Selon une étude publiée cette semaine, le télétravail à temps plein réduirait le stress lié au trajet, mais augmenterait le sentiment d'isolement chez les jeunes employés. Les auteurs recommandent donc un modèle mixte, deux jours à distance et trois jours au bureau.",
          transcript: "Selon une étude publiée cette semaine, le télétravail à temps plein réduirait le stress lié au trajet, mais augmenterait le sentiment d'isolement chez les jeunes employés. Les auteurs recommandent donc un modèle mixte, deux jours à distance et trois jours au bureau.",
          q: 'Quelle est la recommandation des auteurs ?',
          opts: ['Travailler uniquement à distance', 'Travailler uniquement au bureau', 'Alterner télétravail et présence', 'Travailler quatre jours par semaine'],
          a: 2,
          why: '« un modèle mixte, deux jours à distance et trois jours au bureau » = alternating. « donc » signals that a recommendation follows — anticipate the question as soon as you hear it.'
        }
      ]
    },
    {
      id: 'lis-b', title: 'Set B · A2 → B2', level: 'A2–B2', blurb: 'Longer exchanges, requests and reported opinion.',
      items: [
        {
          id: 'b1', level: 'A2', type: 'detail',
          say: "Excusez-moi, je cherche la pharmacie. Elle est à droite ou à gauche ? — Vous prenez la deuxième rue à gauche, c'est juste en face de la boulangerie.",
          transcript: "Excusez-moi, je cherche la pharmacie. Elle est à droite ou à gauche ? — Vous prenez la deuxième rue à gauche, c'est juste en face de la boulangerie.",
          q: 'Où se trouve la pharmacie ?',
          opts: ['À droite, après la boulangerie', 'À gauche, en face de la boulangerie', 'Dans la première rue à droite', 'Derrière la boulangerie'],
          a: 1,
          why: '« deuxième rue à gauche » + « en face de la boulangerie ». The order matters: take the street, then it is opposite the bakery.'
        },
        {
          id: 'b2', level: 'A2', type: 'detail',
          say: "Le musée est gratuit pour les moins de dix-huit ans. Pour les adultes, l'entrée coûte neuf euros, et c'est gratuit le premier dimanche du mois.",
          transcript: "Le musée est gratuit pour les moins de dix-huit ans. Pour les adultes, l'entrée coûte neuf euros, et c'est gratuit le premier dimanche du mois.",
          q: 'Combien paie un adulte le premier dimanche du mois ?',
          opts: ['Neuf euros', 'Rien', 'Six euros', 'Dix-huit euros'],
          a: 1,
          why: 'The exception at the end overrides the price. Exam items love a general rule followed by an exception — train yourself to keep listening after the first price.'
        },
        {
          id: 'b3', level: 'B1', type: 'intent',
          say: "Je t'appelle parce que j'ai deux places pour le concert de samedi, et comme tu m'avais dit que tu aimais ce groupe, je me demandais si ça t'intéressait.",
          transcript: "Je t'appelle parce que j'ai deux places pour le concert de samedi, et comme tu m'avais dit que tu aimais ce groupe, je me demandais si ça t'intéressait.",
          q: 'Quel est le but de l\'appel ?',
          opts: ['Vendre deux billets de concert', 'Proposer une sortie à un ami', 'Annuler un concert', 'Demander un avis sur un groupe de musique'],
          a: 1,
          why: '« je me demandais si ça t\'intéressait » = an invitation. Nothing is sold: the two places already exist and the person is offering one.'
        },
        {
          id: 'b4', level: 'B1', type: 'detail',
          say: "Le colis devait arriver mardi, mais il a été retardé à cause d'une grève. La livraison est maintenant prévue jeudi, avant dix-sept heures.",
          transcript: "Le colis devait arriver mardi, mais il a été retardé à cause d'une grève. La livraison est maintenant prévue jeudi, avant dix-sept heures.",
          q: 'Pourquoi le colis est-il en retard ?',
          opts: ['À cause de la météo', 'À cause d\'une grève', 'Parce que l\'adresse était incorrecte', 'Parce que le client était absent'],
          a: 1,
          why: '« à cause d\'une grève ». Note the two dates: the original (mardi) is the distractor; the new one (jeudi) is the answer if asked when.'
        },
        {
          id: 'b5', level: 'B1', type: 'inference',
          say: "Je pensais que le cours de français commençait lundi matin, mais j'ai reçu un message ce matin : il est déplacé au mercredi soir, salle 204.",
          transcript: "Je pensais que le cours de français commençait lundi matin, mais j'ai reçu un message ce matin : il est déplacé au mercredi soir, salle 204.",
          q: 'Qu\'est-ce qui a changé ?',
          opts: ['Le professeur', 'La salle seulement', 'Le jour et l\'heure du cours', 'Le prix du cours'],
          a: 2,
          why: 'From « lundi matin » to « mercredi soir » — both day and time changed. The room (204) is new information, not a change.'
        },
        {
          id: 'b6', level: 'B1', type: 'intent',
          say: "Voici la situation. Vous voulez vous inscrire dans une salle de sport près de chez vous. Posez des questions au responsable sur les horaires, les tarifs et les cours proposés.",
          transcript: "Voici la situation. Vous voulez vous inscrire dans une salle de sport près de chez vous. Posez des questions au responsable sur les horaires, les tarifs et les cours proposés.",
          q: 'Quel est le type de document ?',
          opts: ['Une annonce publicitaire', 'Une consigne d\'examen (expression orale)', 'Une conversation réelle', 'Un bulletin d\'information'],
          a: 1,
          why: '« Voici la situation… Posez des questions » is the standard phrasing of the speaking Task 2 prompt. Recognising this register helps in the listening section too.'
        },
        {
          id: 'b7', level: 'B1', type: 'detail',
          say: "Nous recherchons un(e) vendeur(se) pour un magasin du centre-ville. Deux ans d'expérience demandés, anglais apprécié, travail du mardi au samedi, trente-cinq heures par semaine. Envoyez votre CV avant le 30 juin.",
          transcript: "Nous recherchons un(e) vendeur(se) pour un magasin du centre-ville. Deux ans d'expérience demandés, anglais apprécié, travail du mardi au samedi, trente-cinq heures par semaine. Envoyez votre CV avant le 30 juin.",
          q: 'Quelle est la date limite pour candidater ?',
          opts: ['Le 30 juin', 'Le 35 juin', 'Le 2 juin', 'Le 25 juin'],
          a: 0,
          why: '« avant le 30 juin ». Numbers are the most common listening failure — write them down the moment you hear them.'
        },
        {
          id: 'b8', level: 'B2', type: 'inference',
          say: "On entend souvent dire que les jeunes ne lisent plus. C'est faux : ils lisent beaucoup, mais autrement. Ce qui a changé, c'est le support, pas la pratique. Le problème, ce n'est pas le téléphone, c'est ce que l'école en fait.",
          transcript: "On entend souvent dire que les jeunes ne lisent plus. C'est faux : ils lisent beaucoup, mais autrement. Ce qui a changé, c'est le support, pas la pratique. Le problème, ce n'est pas le téléphone, c'est ce que l'école en fait.",
          q: 'Quelle est la position du locuteur ?',
          opts: ['Les jeunes ne lisent plus du tout', 'Les jeunes lisent, mais sur des supports différents', 'Il faut interdire les téléphones à l\'école', 'L\'école est responsable de tous les problèmes'],
          a: 1,
          why: '« ils lisent beaucoup, mais autrement… le support, pas la pratique ». He rejects the common claim, then reframes it. Note the last sentence is a criticism of how schools use phones, not a call to ban them.'
        },
        {
          id: 'b9', level: 'B2', type: 'inference',
          say: "Je ne dis pas que la voiture électrique n'a aucun intérêt. Je dis qu'on ne peut pas la présenter comme la solution unique : il faut aussi réduire le nombre de véhicules en circulation, et ça, personne n'ose le dire.",
          transcript: "Je ne dis pas que la voiture électrique n'a aucun intérêt. Je dis qu'on ne peut pas la présenter comme la solution unique : il faut aussi réduire le nombre de véhicules en circulation, et ça, personne n'ose le dire.",
          q: 'Que critique le locuteur ?',
          opts: ['Le fait que les voitures électriques soient interdites', 'Le fait qu\'on présente l\'électrique comme une solution suffisante', 'Le prix des voitures électriques', 'Les transports en commun'],
          a: 1,
          why: 'The concession « Je ne dis pas que… » protects him from being called anti-electric; the real criticism is « la solution unique ». Concession + criticism is the standard B2 argument move — and the same structure you are scored on in speaking Task 3.'
        },
        {
          id: 'b10', level: 'B2', type: 'detail',
          say: "L'enquête a été menée auprès de deux mille personnes dans quatre villes françaises. Soixante pour cent des personnes interrogées disent avoir déjà renoncé à prendre les transports en commun par manque de fiabilité, et ce chiffre monte à soixante-quinze pour cent chez les moins de trente ans.",
          transcript: "L'enquête a été menée auprès de deux mille personnes dans quatre villes françaises. Soixante pour cent des personnes interrogées disent avoir déjà renoncé à prendre les transports en commun par manque de fiabilité, et ce chiffre monte à soixante-quinze pour cent chez les moins de trente ans.",
          q: 'Quelle est la proportion chez les moins de trente ans ?',
          opts: ['60 %', '75 %', '30 %', '2 000'],
          a: 1,
          why: 'Two percentages and a group size are given. The question names the sub-group, so the figure attached to « les moins de trente ans » wins. Percentages in a row are a classic trap.'
        },
        {
          id: 'b11', level: 'B2', type: 'intent',
          say: "Si vous êtes arrivé après dix-huit heures, présentez-vous à l'accueil, votre badge ne fonctionnera plus. Et prévenez votre manager : la sécurité envoie un rapport automatique chaque soir.",
          transcript: "Si vous êtes arrivé après dix-huit heures, présentez-vous à l'accueil, votre badge ne fonctionnera plus. Et prévenez votre manager : la sécurité envoie un rapport automatique chaque soir.",
          q: 'Que doit faire l\'employé arrivé en retard ?',
          opts: ['Utiliser son badge normalement', 'S\'adresser à l\'accueil et prévenir son manager', 'Rentrer chez lui', 'Attendre le lendemain matin'],
          a: 1,
          why: 'Two instructions chained: « présentez-vous à l\'accueil » then « prévenez votre manager ». The badge is explicitly out of order.'
        },
        {
          id: 'b12', level: 'B2', type: 'inference',
          say: "L'entreprise a annoncé cette semaine la fermeture de son site de production. Les syndicats dénoncent un manque de concertation, tandis que la direction assure que chaque salarié s'est vu proposer une mobilité interne dans un autre site.",
          transcript: "L'entreprise a annoncé cette semaine la fermeture de son site de production. Les syndicats dénoncent un manque de concertation, tandis que la direction assure que chaque salarié s'est vu proposer une mobilité interne dans un autre site.",
          q: 'Comment les deux parties présentent-elles la situation ?',
          opts: ['Elles sont d\'accord sur les causes', 'Elles ont des versions opposées', 'La direction refuse tout reclassement', 'Les syndicats approuvent la fermeture'],
          a: 1,
          why: '« Les syndicats dénoncent… tandis que la direction assure… » — the contrast marker « tandis que » signals two opposing framings. This is the most common B2/C1 question type: who says what.'
        }
      ]
    },
    {
      id: 'lis-c', title: 'Set C · B1 → B2+', level: 'B1–B2+', blurb: 'Opinion, nuance and reported speech — the items that decide NCLC 7 vs 8.',
      items: [
        {
          id: 'c1', level: 'B1', type: 'detail',
          say: "La réunion prévue mardi est reportée à jeudi, mais elle aura lieu en visioconférence et durera une heure de moins que prévu.",
          transcript: "La réunion prévue mardi est reportée à jeudi, mais elle aura lieu en visioconférence et durera une heure de moins que prévu.",
          q: 'Qu\'est-ce qui est vrai de la réunion ?',
          opts: ['Elle a été annulée', 'Elle se tiendra jeudi en ligne', 'Elle durera une heure de plus', 'Elle aura lieu mardi en présentiel'],
          a: 1,
          why: 'Reported to Thursday (not cancelled), in video conference, and shorter. Three details, one question — pick the option that matches all of them.'
        },
        {
          id: 'c2', level: 'B1', type: 'intent',
          say: "Écoute, je ne veux pas te mettre la pression, mais si tu envoies ton dossier après la date limite, il ne sera même pas examiné. Tu devrais le finir ce soir.",
          transcript: "Écoute, je ne veux pas te mettre la pression, mais si tu envoies ton dossier après la date limite, il ne sera même pas examiné. Tu devrais le finir ce soir.",
          q: 'Quel est le ton de la personne ?',
          opts: ['Indifférent', 'Inquiet et pressant', 'Ironique', 'En colère contre l\'administration'],
          a: 1,
          why: '« je ne veux pas te mettre la pression, mais… » — the disclaimer is followed by exactly that. « Tu devrais le finir ce soir » is advice under time pressure.'
        },
        {
          id: 'c3', level: 'B1', type: 'detail',
          say: "Pour bénéficier du remboursement, vous devez conserver la facture originale et faire la demande dans les trente jours suivant l'achat. Passé ce délai, aucune réclamation ne sera acceptée.",
          transcript: "Pour bénéficier du remboursement, vous devez conserver la facture originale et faire la demande dans les trente jours suivant l'achat. Passé ce délai, aucune réclamation ne sera acceptée.",
          q: 'Que faut-il faire pour être remboursé ?',
          opts: ['Renvoyer le produit dans les trente jours', 'Garder la facture et demander le remboursement dans les trente jours', 'Téléphoner le jour de l\'achat', 'Présenter la carte de fidélité'],
          a: 1,
          why: 'Two conditions, both required. « Passé ce délai, aucune réclamation ne sera acceptée » reinforces the deadline rather than adding a new one.'
        },
        {
          id: 'c4', level: 'B2', type: 'inference',
          say: "Ce n'est pas que le projet soit mauvais. C'est qu'on nous demande de le réaliser en trois mois, avec deux personnes, alors qu'il en faudrait au moins six pour un travail correct. On nous demande l'impossible.",
          transcript: "Ce n'est pas que le projet soit mauvais. C'est qu'on nous demande de le réaliser en trois mois, avec deux personnes, alors qu'il en faudrait au moins six pour un travail correct. On nous demande l'impossible.",
          q: 'Quelle est la véritable objection du locuteur ?',
          opts: ['Le projet est inutile', 'Les moyens et le délai sont insuffisants', 'Il n\'aime pas ses collègues', 'Le budget est trop élevé'],
          a: 1,
          why: '« Ce n\'est pas que… C\'est que… » pushes the objection away from the project itself and onto resources and timing (3 months vs 6 people). This reframing pattern is a B2 staple.'
        },
        {
          id: 'c5', level: 'B2', type: 'inference',
          say: "On présente l'apprentissage des langues comme une question de talent. C'est une erreur. C'est une question d'heures : celui qui écoute tous les jours pendant six mois progresse toujours, quel que soit son âge.",
          transcript: "On présente l'apprentissage des langues comme une question de talent. C'est une erreur. C'est une question d'heures : celui qui écoute tous les jours pendant six mois progresse toujours, quel que soit son âge.",
          q: 'Que pense le locuteur de l\'âge ?',
          opts: ['L\'âge empêche d\'apprendre', 'L\'âge n\'est pas un obstacle si l\'on pratique régulièrement', 'Seuls les jeunes peuvent progresser', 'Il faut commencer avant six ans'],
          a: 1,
          why: '« quel que soit son âge » = regardless of age. The core claim is volume of practice over talent — and this is, conveniently, the argument behind this whole program.'
        },
        {
          id: 'c6', level: 'B2', type: 'detail',
          say: "Le sondage montre un écart important entre les deux groupes : quatre-vingts pour cent des plus de cinquante ans estiment que le quartier est plus sûr qu'il y a dix ans, contre seulement quarante-cinq pour cent des moins de trente ans.",
          transcript: "Le sondage montre un écart important entre les deux groupes : quatre-vingts pour cent des plus de cinquante ans estiment que le quartier est plus sûr qu'il y a dix ans, contre seulement quarante-cinq pour cent des moins de trente ans.",
          q: 'Quel groupe se sent le plus en sécurité ?',
          opts: ['Les moins de trente ans', 'Les plus de cinquante ans', 'Les deux groupes également', 'Le sondage ne le dit pas'],
          a: 1,
          why: '80 % vs 45 %. « contre » introduces the comparison. Keep the two groups and two figures paired in your notes — reversing them is the most common error on these items.'
        },
        {
          id: 'c7', level: 'B2', type: 'intent',
          say: "Je comprends tout à fait que la transition écologique coûte cher. Mais si l'on continue à repousser les investissements, la facture sera trois fois plus élevée dans dix ans. C'est maintenant qu'il faut décider.",
          transcript: "Je comprends tout à fait que la transition écologique coûte cher. Mais si l'on continue à repousser les investissements, la facture sera trois fois plus élevée dans dix ans. C'est maintenant qu'il faut décider.",
          q: 'Que propose le locuteur ?',
          opts: ['Repousser les investissements', 'Réduire les dépenses publiques', 'Agir immédiatement malgré le coût', 'Attendre dix ans'],
          a: 2,
          why: 'Concession (« je comprends que ce soit cher ») + but + urgency (« c\'est maintenant »). Recognising concession-then-position is the single most useful listening skill at B2.'
        },
        {
          id: 'c8', level: 'B2', type: 'inference',
          say: "Le problème du télétravail, ce n'est pas la productivité — les études montrent qu'elle est stable, voire supérieure. C'est la frontière entre la vie professionnelle et la vie personnelle, qui disparaît quand on travaille depuis chez soi.",
          transcript: "Le problème du télétravail, ce n'est pas la productivité — les études montrent qu'elle est stable, voire supérieure. C'est la frontière entre la vie professionnelle et la vie personnelle, qui disparaît quand on travaille depuis chez soi.",
          q: 'Quel est, selon le locuteur, le principal problème du télétravail ?',
          opts: ['La baisse de productivité', 'La confusion entre vie privée et vie professionnelle', 'Le coût du matériel informatique', 'Les transports'],
          a: 1,
          why: 'The negation « ce n\'est pas la productivité » removes the obvious distractor. The answer is what follows « C\'est… »: the vanishing boundary between personal and professional life.'
        },
        {
          id: 'c9', level: 'B2', type: 'inference',
          say: "Beaucoup d'entreprises disent vouloir embaucher des profils internationaux, mais exigent en même temps une expérience canadienne. Cette contradiction, en pratique, exclut les candidats que l'on prétend attirer.",
          transcript: "Beaucoup d'entreprises disent vouloir embaucher des profils internationaux, mais exigent en même temps une expérience canadienne. Cette contradiction, en pratique, exclut les candidats que l'on prétend attirer.",
          q: 'Quelle contradiction le locuteur souligne-t-il ?',
          opts: ['Les entreprises refusent d\'embaucher', 'Les entreprises veulent des étrangers mais exigent une expérience locale', 'Les candidats ne veulent pas venir au Canada', 'Les entreprises paient trop bas'],
          a: 1,
          why: 'A « want X » + « require Y » conflict where Y excludes X. Listeners who miss the second clause will pick the first option. Immigration and work are the two highest-frequency themes on the exam.'
        },
        {
          id: 'c10', level: 'B2', type: 'detail',
          say: "Le musée propose désormais des visites guidées en langue des signes le premier samedi du mois, à quatorze heures, sur réservation obligatoire. L'entrée reste gratuite pour les moins de vingt-cinq ans.",
          transcript: "Le musée propose désormais des visites guidées en langue des signes le premier samedi du mois, à quatorze heures, sur réservation obligatoire. L'entrée reste gratuite pour les moins de vingt-cinq ans.",
          q: 'Que faut-il faire pour participer à la visite en langue des signes ?',
          opts: ['Payer l\'entrée complète', 'Réserver à l\'avance', 'Venir un dimanche à quatorze heures', 'Avoir moins de vingt-cinq ans'],
          a: 1,
          why: '« sur réservation obligatoire » = you must book. The free entry for under-25s is a separate, irrelevant fact. Two-fact items usually add one fact you don\'t need.'
        },
        {
          id: 'c11', level: 'B2', type: 'inference',
          say: "Je ne suis pas contre le numérique à l'école. Mais remplacer les livres par des tablettes sans former les enseignants, ce n'est pas moderniser, c'est déplacer le problème.",
          transcript: "Je ne suis pas contre le numérique à l'école. Mais remplacer les livres par des tablettes sans former les enseignants, ce n'est pas moderniser, c'est déplacer le problème.",
          q: 'Que reproche le locuteur au projet ?',
          opts: ['De coûter trop cher', 'De ne pas prévoir de formation pour les professeurs', 'De supprimer les cours de lecture', 'De rendre les élèves paresseux'],
          a: 1,
          why: '« sans former les enseignants » carries the criticism; « ce n\'est pas moderniser, c\'est déplacer le problème » restates it. The concession at the start is not his position.'
        },
        {
          id: 'c12', level: 'B2', type: 'inference',
          say: "On m'a proposé un poste à Toronto. J'ai hésité : ma famille est ici, mes amis aussi. Mais j'ai pensé qu'à quarante ans, c'était maintenant ou jamais. Alors j'ai dit oui, même si je sais que les six premiers mois seront difficiles.",
          transcript: "On m'a proposé un poste à Toronto. J'ai hésité : ma famille est ici, mes amis aussi. Mais j'ai pensé qu'à quarante ans, c'était maintenant ou jamais. Alors j'ai dit oui, même si je sais que les six premiers mois seront difficiles.",
          q: 'Que va faire cette personne ?',
          opts: ['Elle va refuser le poste', 'Elle va accepter le poste à Toronto', 'Elle va demander plus de temps', 'Elle va rester près de sa famille'],
          a: 1,
          why: '« Alors j\'ai dit oui » — the decision is already made. « même si je sais que… » is the anticipated difficulty, not a condition of refusal. Past-tense narration ends with the real-time fact.'
        }
      ]
    }
  ]
};
