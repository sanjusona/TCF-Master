/* ============================================================
   data/zero.js — "Start from Zero": a 60-day on-ramp for someone who
   knows nothing in French, with pronunciation respelled for English
   speakers, and a YouTube video for every single day.

   Every video ID below was pulled from the channel's own playlist feed
   (December 2026), so the links resolve.
   Method for the 60 days: watch → repeat out loud → write → review.
   Nothing here is passive. Speaking starts on day 1.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const V = (t, id, min, note) => ({ ty: 'video', t, id, min, note });
  const S = (t, note) => ({ ty: 'say', t, note });
  const A = (t, href) => ({ ty: 'app', t, href });
  const W = (t) => ({ ty: 'write', t });
  const Wd = (t) => ({ ty: 'words', t });
  const L = (t) => ({ ty: 'listen', t });
  const R = (t) => ({ ty: 'rule', t });

  /* ---------- pronunciation rules, respelled for English speakers ---------- */
  const SOUND_RULES = [
    { r: 'Final consonants are usually SILENT',
      ex: 'salut → sa-LU · petit → puh-TEE · vous → voo · beaucoup → bo-KOO',
      note: 'The big one. You do not pronounce the last letter of most words. Exceptions: c, r, f, l are often sounded (avec → a-VEK, bonjour → bon-ZHOOR).' },
    { r: 'The French R comes from the throat',
      ex: 'merci → mair-SEE · Paris → pa-REE · trois → trwah',
      note: 'Like a light gargle, not an English "r". Never roll it from the front. It is fine to be imperfect — being understood is the goal.' },
    { r: 'ou = "oo" · u = no English equivalent',
      ex: 'vous → voo (oo) · tu → TU (round your lips tight and say "ee")',
      note: 'The "u" sound: say "ee" with your lips pursed as if whistling. Practise: tu, rue, vu, plus.' },
    { r: 'Nasal vowels: don\'t finish the n',
      ex: 'bon → BON (n in your nose, not your mouth) · un → UN · vin → VEN · blanc → BLON',
      note: 'an/en, in/ain, on, un are nasal. Air goes out of your nose and you stop before closing the n.' },
    { r: 'ç = "s" · c before e/i = "s" · c before a/o/u = "k"',
      ex: 'ça va → sa VA · merci → mair-SEE · café → ka-FAY · comme → KOM',
      note: 'The little tail on ç exists to keep the "s" sound before a, o, u.' },
    { r: 'é = "ay" · è/ê = "eh" · e without an accent often disappears',
      ex: 'café → ka-FAY · père → PEHR · je → zhuh · le → luh · petit → puh-TEE',
      note: 'The accent marks are not decoration: they change the sound. This is why spelling matters from day one.' },
    { r: 'Words link together (liaison)',
      ex: 'les amis → lay-za-MEE · vous avez → voo-za-VAY · un enfant → un-non-FON',
      note: 'A silent final consonant comes out as a z or n sound when the next word starts with a vowel. This is why French sounds fast.' },
    { r: 'Stress the LAST syllable of a group of words',
      ex: 'comment allez-vous → ko-mon-ta-lay-VOO · un petit café → un ptee ka-FAY',
      note: 'English stresses syllables; French stresses the end of the whole phrase. Keep everything before the end flat.' },
    { r: 'The apostrophe eats the e',
      ex: 'je ai → j\'ai (zhay) · le ami → l\'ami (la-MEE) · je ne ai pas → je n\'ai pas',
      note: 'le, la, je, ne, de, que drop their vowel before another vowel. That is all l\', j\', n\', d\', qu\' is.' },
    { r: 'Last, siempre: repeat out loud',
      ex: 'Say every phrase three times. Once reading, once looking away, once recording yourself.',
      note: 'Reading French silently teaches your eye. Speaking teaches your mouth. The exam tests your mouth — and the only way there is volume of repetitions.' }
  ];

  /* ---------- phrasebook with pronunciation ---------- */
  const PHRASES = [
    { cat: 'Greetings', fr: 'Bonjour', say: 'bon-ZHOOR', en: 'Hello / good morning', note: 'Use it with anyone until early evening. The polite default.' },
    { cat: 'Greetings', fr: 'Bonsoir', say: 'bon-SWAHR', en: 'Good evening', note: 'From about 6 pm.' },
    { cat: 'Greetings', fr: 'Salut', say: 'sa-LU', en: 'Hi / bye (informal)', note: 'Only with friends and family — never a stranger.' },
    { cat: 'Greetings', fr: 'Au revoir', say: 'oh vuh-WAHR', en: 'Goodbye', note: 'Safe with anyone.' },
    { cat: 'Greetings', fr: 'Bonne journée', say: 'bun zhoor-NAY', en: 'Have a good day', note: 'Say it as you leave a shop. You will hear it constantly.' },
    { cat: 'Greetings', fr: 'À bientôt', say: 'a byen-TOH', en: 'See you soon', note: 'Nasal "en" in bientôt — don\'t close the n.' },
    { cat: 'Greetings', fr: 'Comment allez-vous ?', say: 'ko-mon ta-lay VOO', en: 'How are you? (formal)', note: 'The liaison makes "allez-vous" sound like "ta-lay VOO".' },
    { cat: 'Greetings', fr: 'Ça va ?', say: 'sa VA', en: 'How\'s it going? (informal)', note: 'Reply: « Ça va, merci. »' },
    { cat: 'Greetings', fr: 'S\'il vous plaît', say: 'seel voo PLEH', en: 'Please (formal)', note: 'S\'il te plaît with friends.' },
    { cat: 'Greetings', fr: 'Merci', say: 'mair-SEE', en: 'Thank you', note: 'Add « beaucoup » → merci beaucoup (mair-SEE bo-KOO).' },
    { cat: 'Greetings', fr: 'De rien', say: 'duh RYEN', en: 'You\'re welcome', note: 'Also: « Je vous en prie » (formal).' },
    { cat: 'Greetings', fr: 'Pardon / Excusez-moi', say: 'par-DON / ex-ku-zay MWAH', en: 'Sorry / excuse me', note: 'To get attention or pass by.' },

    { cat: 'About you', fr: 'Je m\'appelle…', say: 'zhuh ma-PELL', en: 'My name is…', note: 'Literally "I call myself".' },
    { cat: 'About you', fr: 'Je suis…', say: 'zhuh SWEE', en: 'I am…', note: 'Je suis marié(e) · Je suis étudiant(e).' },
    { cat: 'About you', fr: 'J\'habite à…', say: 'zha-BEET a', en: 'I live in…', note: 'The h in habite is silent; the j\' eats the vowel.' },
    { cat: 'About you', fr: 'J\'ai… ans', say: 'zhay … on', en: 'I am … years old', note: 'Age uses avoir: « J\'ai trente ans » = zhay tran-TON. Never « je suis ». ' },
    { cat: 'About you', fr: 'Je travaille…', say: 'zhuh tra-VIE', en: 'I work…', note: 'Je travaille dans un bureau.' },
    { cat: 'About you', fr: 'J\'apprends le français', say: 'zha-PRON luh fron-SEH', en: 'I am learning French', note: 'Your most useful sentence for the next 60 days.' },
    { cat: 'About you', fr: 'Je ne comprends pas', say: 'zhuh nuh kom-pron PA', en: 'I don\'t understand', note: 'Learn this on day 1. It saves conversations.' },
    { cat: 'About you', fr: 'Pouvez-vous répéter ?', say: 'poo-vay voo ray-pay-TAY', en: 'Can you repeat that?', note: 'Formal — use it with strangers.' },
    { cat: 'About you', fr: 'Parlez plus lentement, s\'il vous plaît', say: 'par-lay ploo lon-TMON seel voo PLEH', en: 'Please speak more slowly', note: 'You will use this more than you expect.' },
    { cat: 'About you', fr: 'Comment ça s\'écrit ?', say: 'ko-mon sa say-KREE', en: 'How is it spelled?', note: 'Useful in the listening test when you hear a name.' },

    { cat: 'Getting things', fr: 'Je voudrais…', say: 'zhuh voo-DREH', en: 'I would like…', note: 'The polite engine for buying, ordering, requesting. Use it instead of « je veux ».' },
    { cat: 'Getting things', fr: 'Combien ça coûte ?', say: 'kom-byen sa KOOT', en: 'How much is it?', note: 'Nasal "ien" in combien.' },
    { cat: 'Getting things', fr: 'C\'est combien ?', say: 'say kom-BYEN', en: 'How much is it? (casual)', note: 'Same question, shorter.' },
    { cat: 'Getting things', fr: 'Où sont les toilettes ?', say: 'oo son lay twa-LET', en: 'Where are the toilets?', note: 'Sounds like "oo son" — the t of sont links.' },
    { cat: 'Getting things', fr: 'L\'addition, s\'il vous plaît', say: 'la-dee-SYON seel voo PLEH', en: 'The bill, please', note: 'In a restaurant.' },
    { cat: 'Getting things', fr: 'Je cherche…', say: 'zhuh SHEHRCH', en: 'I\'m looking for…', note: 'Je cherche la gare · Je cherche un hôtel.' },
    { cat: 'Getting things', fr: 'C\'est tout', say: 'say TOO', en: 'That\'s all', note: 'At a market or shop.' },
    { cat: 'Getting things', fr: 'Je peux… ?', say: 'zhuh PUH', en: 'May I… ?', note: 'Je peux payer par carte ? = may I pay by card?' },
    { cat: 'Getting things', fr: 'Aujourd\'hui / Demain / Hier', say: 'oh-zhoor-DWEE / duh-MEN / ee-YEHR', en: 'Today / tomorrow / yesterday', note: 'Three words you will need in the speaking test.' },
    { cat: 'Getting things', fr: 'Ici / Là / À droite / À gauche', say: 'ee-SEE / LA / a DRWAT / a GOHSH', en: 'Here / there / right / left', note: 'Directions. « Tout droit » = straight ahead.' },

    { cat: 'Numbers', fr: 'un, deux, trois, quatre, cinq', say: 'un, duh, trwah, KAT-ruh, sank', en: '1, 2, 3, 4, 5', note: 'Quatre and cinq: the finals are nearly silent.' },
    { cat: 'Numbers', fr: 'six, sept, huit, neuf, dix', say: 'sees, SET, weet, nuhf, DEEZ', en: '6, 7, 8, 9, 10', note: 'Final consonant silence: dix → "dee" alone, "deez" before a vowel.' },
    { cat: 'Numbers', fr: 'onze, douze, treize, quatorze, quinze', say: 'onz, dooz, trez, ka-TORZ, kenz', en: '11–15', note: 'All end in a soft "z" sound.' },
    { cat: 'Numbers', fr: 'seize, dix-sept, dix-huit, dix-neuf, vingt', say: 'sez, dee-SET, deez-WEET, deez-NUHF, ven', en: '16–20', note: 'vingt is nasal: "ven".' },
    { cat: 'Numbers', fr: 'trente, quarante, cinquante', say: 'tront, ka-RONT, san-KONT', en: '30, 40, 50', note: 'Notice the nasal -ante endings.' },
    { cat: 'Numbers', fr: 'soixante, soixante-dix, quatre-vingts, quatre-vingt-dix', say: 'swa-SONT, swa-sont-DEES, kat-ruh-VEN, kat-ruh-ven-DEES', en: '60, 70, 80, 90', note: 'French counts in scores: 70 = "sixty-ten", 80 = "four-twenties", 90 = "four-twenty-ten". It becomes automatic faster than you fear.' },
    { cat: 'Numbers', fr: 'cent / mille', say: 'son / MEEL', en: '100 / 1000', note: 'deux cents (200) · mille euros (1000 euros).' }
  ];

  const WEEKDAYS = [
    { d: 'lundi', say: 'lun-DEE', en: 'Monday' },
    { d: 'mardi', say: 'mar-DEE', en: 'Tuesday' },
    { d: 'mercredi', say: 'mair-kruh-DEE', en: 'Wednesday' },
    { d: 'jeudi', say: 'zhuh-DEE', en: 'Thursday' },
    { d: 'vendredi', say: 'von-druh-DEE', en: 'Friday' },
    { d: 'samedi', say: 'sam-DEE', en: 'Saturday' },
    { d: 'dimanche', say: 'dee-MONSH', en: 'Sunday' }
  ];

  const ACCENTS = [
    { a: 'é', name: 'accent aigu', say: 'ay', ex: 'café (ka-FAY), école (ay-KOL), été (ay-TAY)' },
    { a: 'è', name: 'accent grave', say: 'eh', ex: 'père (PEHR), très (TREH), après (a-PREH)' },
    { a: 'ê', name: 'accent circonflexe', say: 'eh', ex: 'forêt (fo-REH), tête (TET), hôtel (o-TEL)' },
    { a: 'ç', name: 'cédille', say: 's', ex: 'ça (sa), garçon (gar-SON), français (fron-SEH)' },
    { a: 'ë / ï', name: 'tréma', say: 'say both vowels', ex: 'Noël (no-EL), naïf (na-EEF)' }
  ];

  /* ============================================================
     THE 60 DAYS
     ============================================================ */
  const DAYS = [
    /* ---------- WEEK 1 · Sounds and survival ---------- */
    { d: 1, title: 'Say your first French words', focus: 'Greetings + the polite basics',
      minutes: 50, can: 'Greet someone, say goodbye, and be polite — in the right register.',
      tasks: [
        V('French Greetings (French Essentials Lesson 1)', 'hd0_GZHHWeE', 10, 'Watch once straight through. Then watch again and repeat every phrase out loud, twice.'),
        S('bonjour — bon-ZHOOR', 'Say it 5 times. Notice: the -jour of bonjour has the throaty R.'),
        S('bonsoir — bon-SWAHR · salut — sa-LU · au revoir — oh vuh-WAHR', 'Say each 5 times, out loud. Then close your eyes and say them again.'),
        S('merci — mair-SEE · s\'il vous plaît — seel voo PLEH · de rien — duh RYEN', 'These three make you sound polite immediately.'),
        Wd('10 words: bonjour, bonsoir, salut, au revoir, merci, s\'il vous plaît, de rien, pardon, oui, non'),
        W('Copy all 10 words by hand, twice. Handwriting is how spelling enters your body.')
      ] },

    { d: 2, title: 'The alphabet & the 5 accents', focus: 'Letters, accent marks, and why they matter',
      minutes: 50, can: 'Spell your own name in French and read the accents correctly.',
      tasks: [
        V('The French Alphabet (French Essentials Lesson 3)', 'PaOVHdpRAK8', 9, 'Say each letter after her. Then do the whole alphabet alone, twice.'),
        V('The french alphabet — short version', 'OGkbK9-_BRE', 4, 'A quicker pass for repetition. Say the letters with her.'),
        R('é = "ay" · è/ê = "eh" · ç = "s" · ë/ï = say both vowels. The accent changes the sound, not just the look.'),
        S('A B C D E F G H I J K L M N O P Q R S T U V W X Y Z', 'Recite the alphabet aloud. Then spell your first name letter by letter, French style.'),
        Wd('10 words: un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix'),
        W('Write the alphabet once, plus é è ê ç ë ï — with one example word for each accent.')
      ] },

    { d: 3, title: 'Numbers 1–20 and the French R', focus: 'Counting + the one sound that scares everyone',
      minutes: 50, can: 'Understand and say any number from 1 to 20, and produce a French R.',
      tasks: [
        V('French Numbers 1 to 20 (French Essentials Lesson 2)', 'H2-REbL2OU0', 8, 'Repeat every number out loud. Pause the video and say them alone.'),
        V('How to pronounce R in French', 'MrjMJ_PAlB8', 4, 'Do the mouth exercise with her. Ten reps of the R sound.'),
        R('Final consonant silence: « six » alone = sees; « six ans » = see-ZON. The last letter wakes up before a vowel.'),
        S('un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize', 'All 16 aloud, then count backwards from sixteen.'),
        W('Write the numbers 1–20 in words. Say each one as you write it.')
      ] },

    { d: 4, title: 'Introduce yourself', focus: 'Your first full sentences',
      minutes: 55, can: 'Say your name, where you live, what you do, and ask someone the same.',
      tasks: [
        V('Learn French with Alexa — Free French Lesson 1', 'eq--V9P4rmM', 19, 'A full beginner lesson: vocabulary, countries, a quiz. Watch it in one sitting — it is your first "real class".'),
        S('Je m\'appelle… — zhuh ma-PELL', 'Introduce yourself out loud, then spell your name letter by letter.'),
        S('J\'habite à… — zha-BEET a', 'Say the city you live in. Then say a city you want to live in.'),
        S('Je suis… — zhuh SWEE', '« Je suis étudiant » / « Je suis marié » / « Je suis comptable ».'),
        W('Write 4 sentences about yourself: name, city, job, age (age uses J\'AI, not je suis).'),
        Wd('6 new words from the video — write them on one line each with the pronunciation you hear')
      ] },

    { d: 5, title: 'Être and avoir — the two engines', focus: 'je suis / j\'ai, and all the forms',
      minutes: 55, can: 'Use the two most important verbs correctly in 12 forms.',
      tasks: [
        V('Être & Avoir (French Essentials Lesson 10)', '84olv0BM4oY', 12, 'Write all the forms on paper as she says them.'),
        S('je suis · tu es · il est · nous sommes · vous êtes · ils sont', 'Say the ladder aloud. Then say it again with the pronouns dropped: suis, es, est, sommes, êtes, sont.'),
        S('j\'ai · tu as · il a · nous avons · vous avez · ils ont', 'Six forms. Notice vous avez sounds like "voo-za-VAY".'),
        R('Age uses avoir: « j\'ai trente ans ». Never « je suis trente ans ». This is the classic beginner error.'),
        W('Write 5 sentences: three with être, two with avoir. Read each out loud as you write it.'),
        A('Then do lesson 1 drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 6, title: 'Tu or vous? — and saying no', focus: 'Register + negation',
      minutes: 50, can: 'Choose tu or vous correctly, and make any sentence negative.',
      tasks: [
        V('Simple Negations — part 1 (French Essentials Lesson 13)', 'Rymbg3PnyL0', 9, 'Repeat every negative sentence out loud.'),
        R('« tu » = friends, family, children. « vous » = strangers, shops, institutions, anyone older. Getting this wrong is the most noticeable mistake you can make.'),
        S('Je ne comprends pas — zhuh nuh kom-pron PA', 'Your survival sentence. Say it 5 times.'),
        S('Je ne sais pas — zhuh nuh say PA · Ce n\'est pas grave — suh nay pa GRAV', '« Je ne sais pas » = I don\'t know. « Ce n\'est pas grave » = it doesn\'t matter.'),
        W('Write 4 negative sentences: Je ne… pas. Then say each out loud.'),
        A('Do the negation drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 7, title: 'Week 1 review + your first listening', focus: 'Consolidate — no new grammar',
      minutes: 50, can: 'Survive a first short exchange and understand slow, simple French.',
      tasks: [
        V('Survival Phrases in French | Super Easy French 63', 'V0mOUg3zK_A', 8, 'Real slow French with subtitles. Watch once with subtitles, once without.'),
        S('All 20 phrases you have met this week — say them in one run', 'This is your first "fluency run". Do not read; look away and say them.'),
        W('Write 5 sentences about yourself, using only what you know: name, city, job, age, one negation.'),
        L('20 minutes of French audio in the background (this video, repeated). Passive exposure counts — but it is not a substitute for speaking.'),
        A('Review the "First words" deck in the Flashcards decks', '#/flashcards')
      ] },

    /* ---------- WEEK 2 · Days, months, time ---------- */
    { d: 8, title: 'Days of the week', focus: 'lundi → dimanche',
      minutes: 45, can: 'Talk about your week and understand a day when you hear it.',
      tasks: [
        V('The French Days of the Week (French Essentials Lesson 4)', 'rim94Xp2XQ4', 7, 'Repeat each day out loud.'),
        V('French days of the week children\'s song | Les jours de la semaine', '9ph4BjjW0QM', 3, 'Silly, effective. Listen twice and sing along once.'),
        S('lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', 'Say the week twice, then backwards.'),
        R('Days are not capitalised in French: « lundi », not « Lundi ».'),
        W('Write the 7 days, then write what you do on three of them: « Le lundi, je travaille. »'),
        Wd('7 words: les jours de la semaine')
      ] },

    { d: 9, title: 'Months & seasons', focus: 'Dates, birthdays, weather words',
      minutes: 45, can: 'Say any date and talk about the seasons.',
      tasks: [
        V('The French Months of the Year (French Essentials Lesson 5)', 'JyROOY4RPJg', 8, 'Repeat each month out loud.'),
        V('The French Weather & Seasons (French Essentials Lesson 6)', 'Kq4Luegns8c', 9, 'Note the weather phrases: il fait beau, il pleut, il fait froid.'),
        S('janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre', 'All twelve. Then say your birth month and the current month.'),
        W('Write today\'s date in French: « Aujourd\'hui, c\'est le … »'),
        Wd('10 words: weather + seasons')
      ] },

    { d: 10, title: 'Telling the time', focus: 'Quelle heure est-il ?',
      minutes: 50, can: 'Ask and tell the time, and understand it in a listening test.',
      tasks: [
        V('What Time Is It? — part 1 (French Essentials Lesson 15)', 'hz2gOqBF_kI', 9, 'Repeat every time expression.'),
        V('What Time Is It? — part 2 (French Essentials Lesson 16)', 'qsQkpbZ5LMk', 8, 'The second half covers the trickier hours.'),
        R('The exam uses the 24-hour clock: « dix-huit heures » = 18:00, « vingt heures » = 20:00. This appears in listening questions constantly.'),
        S('Quelle heure est-il ? — kel UHR eh-TEEL', 'Ask it, then answer: « Il est … heures. »'),
        W('Write 5 times in French: 8:00, 12:30, 15:45, 19:00, 22:15.')
      ] },

    { d: 11, title: 'Subject pronouns', focus: 'je, tu, il, elle, on, nous, vous, ils, elles',
      minutes: 50, can: 'Use all nine subject pronouns, including the elusive « on ».',
      tasks: [
        V('French Subject Pronouns (French Essentials Lesson 9)', '8LBvMfR7fWc', 9, 'Repeat the ladder out loud.'),
        R('« on » = "one / we / people" in speech and is always followed by a singular verb: « on va », not « on allons ».'),
        S('je, tu, il, elle, on, nous, vous, ils, elles', 'Say them, then say each with « suis » or « ai ».'),
        W('Write 6 sentences, one for each pronoun you are least sure about.'),
        A('Do the Grammar console drills for lessons 1 and 2', '#/lesson/g-present')
      ] },

    { d: 12, title: 'Accents in detail', focus: 'é, è, ê, ç, ë — and why spelling changes meaning',
      minutes: 45, can: 'Explain and hear the difference between é and è, and type them.',
      tasks: [
        V('French accents — part 1 (French Essentials Lesson 17)', '7VOhQ2V4E14', 8, 'Repeat the example words.'),
        V('French accents — part 2 (French Essentials Lesson 18)', 'Q9jE16C_V7U', 8, 'Keep going — this is where accents become concrete.'),
        R('« été » (summer) and « ete » are not the same word. Marks are graded in the writing test, and you must type them on a QWERTY keyboard.'),
        S('café, école, été, père, très, après, forêt, tête, garçon, français', 'Say each, exaggerating the accent sound.'),
        W('Type the 5 accents and one example word for each, using the accent keys in the writing lab.'),
        A('Open the writing lab and type your 5 sentences from day 7 — use the accent keys', '#/writing')
      ] },

    { d: 13, title: 'Vowels and nasal sounds', focus: 'on / an / in / un, and ou vs u',
      minutes: 50, can: 'Produce the nasal vowels and tell ou from u.',
      tasks: [
        V('Vowel Sounds in French (Learn French With Alexa)', '0mC2zRtx8h8', 9, 'Copy the mouth shapes. Pause and repeat.'),
        V('Master the 4 French Nasal Vowels: AN IN ON UN', '81_IUit_LLA', 9, 'The single most useful pronunciation video for a beginner.'),
        R('Nasal vowel: air goes out of your nose and you stop before closing the n. « bon » is not "bonn".'),
        S('bon, blanc, vin, un, comment, combien, bientôt, français, maison', 'Say each twice — one slow, one at normal speed.'),
        W('Write the 9 words. Underline the nasal vowel in each.')
      ] },

    { d: 14, title: 'Week 2 review + a real French video', focus: 'Consolidate, then hear real speed',
      minutes: 55, can: 'Give a 5-sentence self-introduction and follow slow authentic French.',
      tasks: [
        V('100 French Words You Already Know | Super Easy French 94', 'uOuzm_APZWM', 10, 'You will understand far more than you expect — most English words ending in -tion, -able, -ique exist in French.'),
        S('Your 5-sentence self-introduction, from memory', 'Record it on your phone. Listen back once. Note the words you stumbled on.'),
        W('Write your self-introduction (60 days from now this becomes a 60–120 word exam task).'),
        A('Review the "First words" and "Survival" decks in the Flashcards decks', '#/flashcards'),
        L('20 minutes of slow French in the background.')
      ] },

    /* ---------- WEEK 3 · Building sentences ---------- */
    { d: 15, title: 'Regular -er verbs', focus: 'parler, travailler, aimer, habiter',
      minutes: 50, can: 'Conjugate any regular -er verb in the present tense.',
      tasks: [
        V('Group 1 Regular French Verbs ending in -ER', 'j3gqgpxxtqI', 10, 'Write the endings while she explains them.'),
        R('-er endings: e, es, e, ons, ez, ent. The endings of il, elle, on, ils and elles all sound the same — silent.'),
        S('je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent', 'Say the ladder aloud. Then do the same with « travailler ».'),
        W('Write 6 sentences in the present tense about your work or studies.'),
        A('Do the Grammar console present-tense drills', '#/lesson/g-present')
      ] },

    { d: 16, title: 'Le, la, les — noun gender', focus: 'Definite articles',
      minutes: 45, can: 'Give a noun its article — which is how you actually learn a French word.',
      tasks: [
        V('French Definite Article — how to say THE (French Essentials Lesson 7)', '054MD3i3RDE', 8, 'Repeat every noun with its article.'),
        R('Always learn a word with its article: not « table » but « la table ». Gender is not optional, and it is graded.'),
        S('le livre, la table, les livres, les tables, l\'école', 'Say each with its article, three times.'),
        W('Write 10 objects from your room with their article. Check each one — guess if needed, then mark your guesses.'),
        Wd('10 nouns, always with le or la')
      ] },

    { d: 17, title: 'Un, une, des', focus: 'Indefinite articles and plurals',
      minutes: 45, can: 'Use un / une / des and make nouns plural.',
      tasks: [
        V('French Indefinite Article (French Essentials Lesson 8)', 'xw1sORGoEOY', 8, 'Repeat aloud.'),
        R('Plurals: usually add -s, but you do not hear it. « un livre / des livres » sound the same except for the article.'),
        S('un livre, une table, des livres, des tables', 'Say each pair aloud.'),
        W('Rewrite your day-16 list with un / une instead of le / la.'),
        A('Do the article drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 18, title: 'Aller + where you go', focus: 'je vais, tu vas, il va…',
      minutes: 50, can: 'Say where you are going and where you come from.',
      tasks: [
        V('Aller (to go) + prepositions (French Essentials Lesson 11)', '2oB5kR7CH8M', 10, 'Repeat every form and every city phrase.'),
        R('« Je vais à Montréal » (to a city) · « Je vais en France » (to a feminine country) · « Je vais au Canada » (to a masculine country).'),
        S('je vais, tu vas, il va, nous allons, vous allez, ils vont', 'Say the ladder, then « je vais au travail » and « je vais à l\'école ».'),
        W('Write 5 sentences: where you go on 5 different days.'),
        Wd('8 words: places in town')
      ] },

    { d: 19, title: 'Prepositions of place', focus: 'dans, sur, sous, à côté de, en face de',
      minutes: 45, can: 'Describe where things are.',
      tasks: [
        V('French prepositions (French Essentials Lesson 12)', 'iEyvIzPKuIY', 9, 'Say each preposition with a gesture — gestures help them stick.'),
        S('dans, sur, sous, devant, derrière, à côté de, en face de, entre', 'Say each with your hand showing the position.'),
        W('Write 5 sentences: « Le livre est sur la table. »'),
        L('15 minutes of slow French while doing something else.')
      ] },

    { d: 20, title: 'Asking questions — all three ways', focus: 'Intonation, est-ce que, inversion',
      minutes: 55, can: 'Ask any question in three different registers.',
      tasks: [
        V('How to ask questions in French | Est-ce que | Inversion | Intonation', 'N8kuQTOt5QI', 10, 'Repeat each of the three forms.'),
        V('Asking questions with INVERSIONS (French Essentials Lesson 31)', '58kpyGQpamQ', 9, 'The formal form — the one that earns marks in the speaking test.'),
        R('This matters for the exam: speaking Task 2 is scored on your ability to ASK questions. Using all three forms in one answer is the cheapest way to show range.'),
        S('Tu viens ? · Est-ce que tu viens ? · Viens-tu ?', 'Say the same question three ways. Then do it with « vous venez ».'),
        W('Write 6 questions: two with est-ce que, two with inversion, two with a question word (où, quand, comment).')
      ] },

    { d: 21, title: 'Week 3 review + directions', focus: 'Consolidate + real slow listening',
      minutes: 50, can: 'Ask for and follow simple directions.',
      tasks: [
        V('French for Beginners: Asking & Giving Directions | Super Easy French 147', 'ZKnn-l4mLLQ', 10, 'Watch with French subtitles first, then without.'),
        S('Où est la gare ? · C\'est à droite · C\'est à gauche · C\'est tout droit', 'Say the four direction phrases, then answer them.'),
        W('Write a short dialogue: you ask a stranger for the station. 6 lines total.'),
        A('Review the "Survival" deck in the Flashcards decks', '#/flashcards')
      ] },

    /* ---------- WEEK 4 · Everyday vocabulary ---------- */
    { d: 22, title: 'Food and « du / de la »', focus: 'Partitive articles + ordering',
      minutes: 50, can: 'Order food and talk about what you eat.',
      tasks: [
        V('French Partitive Articles: du, de la, des, de l\'', '9rufc-nQj_M', 10, 'Repeat each example out loud.'),
        V('How to Order at a French Bakery Like a Local | Super Easy French 67', '-4p0fngSbUs', 8, 'Slow authentic French. Note the phrases you recognise.'),
        R('« Je voudrais du pain » = some bread. This is the polite form — use « je voudrais », never « je veux ».'),
        S('Je voudrais un café, s\'il vous plaît · Je voudrais du pain · L\'addition, s\'il vous plaît', 'Say each three times.'),
        W('Write a 5-line café dialogue.'),
        Wd('10 words: food')
      ] },

    { d: 23, title: 'My, your, his, her', focus: 'Possessive adjectives',
      minutes: 45, can: 'Say what belongs to whom, agreeing with the thing owned.',
      tasks: [
        V('The French Possessive Adjectives — Mon Ma Mes', 'mikQZVl13VY', 9, 'Repeat every form.'),
        R('The possessive agrees with the THING, not the owner: « ma mère » (feminine), « mon père » (masculine).'),
        S('mon père, ma mère, mes parents, mon frère, ma sœur', 'Say each aloud, then describe one person in your family.'),
        W('Write 5 sentences about your family using mon / ma / mes.'),
        A('Do the possessive drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 24, title: 'Reflexive verbs — my day', focus: 'je me lève, je me couche',
      minutes: 50, can: 'Describe your daily routine from morning to night.',
      tasks: [
        V('French Daily Routine Using Reflexive Verbs — Easy Grammar Lesson', '4sQtV8yYzcY', 10, 'Repeat every phrase.'),
        S('Je me lève à six heures · Je me lave · Je me couche à onze heures', 'Say your own routine: three sentences, out loud.'),
        W('Write 6 sentences describing your day, using at least three reflexive verbs.'),
        Wd('10 words: daily routine')
      ] },

    { d: 25, title: 'Le futur proche', focus: 'aller + infinitive — what you are going to do',
      minutes: 50, can: 'Talk about your plans using near future.',
      tasks: [
        V('The FUTUR PROCHE = going to in English // French conjugation course', 'UlW3OHHkD5I', 9, 'Repeat every example.'),
        R('Futur proche = aller + infinitive: « je vais réviser » = I am going to revise. This is how most spoken future in French is expressed — and you will need it for speaking Task 1 ("what will you do after the exam?").'),
        S('Je vais travailler · Tu vas apprendre · Nous allons habiter à Montréal', 'Say five plans out loud.'),
        W('Write 5 sentences about your plans for next week, then 3 about next year.'),
        A('Do the future-tense drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 26, title: 'Comparatives', focus: 'plus… que, moins… que, meilleur',
      minutes: 45, can: 'Compare two things.',
      tasks: [
        V('Practise your French Comparatives — plus que, moins que', 'Mj15n078_XM', 9, 'Repeat the examples.'),
        S('Le café est plus cher que le thé · La ville est moins calme que la campagne', 'Say two comparisons of your own.'),
        W('Write 4 comparative sentences about your city, your job, or your food.'),
        L('15 minutes of slow French in the background.')
      ] },

    { d: 27, title: 'Numbers 20–100', focus: 'The score-based system: 70, 80, 90',
      minutes: 50, can: 'Say and hear any number up to 100 — including prices and times.',
      tasks: [
        V('French numbers 1-100 (Learn French With Alexa)', 'CEx2fPn-_UE', 10, 'Repeat every number.'),
        V('How to count from 10 to 100 in French', 'Q4MNUo_WPeE', 5, 'A second pass — the 70/80/90 range is what trips people.'),
        S('soixante-dix, soixante-quinze, quatre-vingts, quatre-vingt-dix, cent', 'Say the "hard" numbers five times each. Then say a random number between 1 and 100 in English and translate it.'),
        W('Write 10 numbers between 60 and 100 in words.'),
        Wd('10 words: numbers 20–100')
      ] },

    { d: 28, title: 'Week 4 review + listening', focus: 'Consolidate + slow authentic French',
      minutes: 55, can: 'Describe your day, your family, your plans — and understand a slow vlog.',
      tasks: [
        V('Morning Routine in Slow French | Super Easy French 158', 'tcF32PewZqY', 12, 'Watch with French subtitles. On the second pass, pause after each sentence and repeat it.'),
        W('Write 8 sentences about your day (present tense + futur proche). Read them out loud twice.'),
        A('Review the "Everyday B1" deck in the Flashcards decks', '#/flashcards'),
        S('Retell the video in 4 sentences, out loud', 'Use your own words. This is shadowing, and it is how listening turns into speaking.')
      ] },

    /* ---------- WEEK 5 · The past ---------- */
    { d: 29, title: 'The passé composé (avoir)', focus: 'j\'ai parlé, j\'ai fini — your first past tense',
      minutes: 55, can: 'Say what you did yesterday.',
      tasks: [
        V('How to build the PASSÉ COMPOSÉ with AVOIR // French conjugation course', 'muVni0GxE48', 10, 'Write the participle patterns as she explains them.'),
        R('Passé composé = avoir + past participle: « j\'ai parlé » (I spoke), « j\'ai fini » (I finished), « j\'ai vu » (I saw). Most -er verbs end in -é.'),
        S('J\'ai travaillé · J\'ai mangé · J\'ai regardé un film · J\'ai fini', 'Say four things you did yesterday.'),
        W('Write 5 sentences about yesterday with avoir + past participle.'),
        A('Do the past-tense drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 30, title: 'Passé composé with être', focus: 'je suis allé(e) — movement verbs',
      minutes: 55, can: 'Use the right auxiliary and agree the participle.',
      tasks: [
        V('How to build the PASSÉ COMPOSÉ with ÊTRE // French conjugation course', 'iUBHlOT48w0', 10, 'Repeat each verb with the right subject.'),
        V('Être or Avoir in the Passé Composé in French', 'R7CMGVsanu8', 11, 'The choice between them, explained once and for all.'),
        R('Movement verbs take être and the participle agrees: « je suis allée » if you are female. « j\'ai allé » is the single most common beginner error.'),
        S('Je suis allé(e) au marché · Je suis resté(e) à la maison · Je suis arrivé(e) à huit heures', 'Say your own three, with the correct agreement.'),
        W('Write 5 sentences with être verbs.')
      ] },

    { d: 31, title: 'L\'imparfait', focus: 'the "used to" tense — background and habit',
      minutes: 55, can: 'Describe what things were like in the past.',
      tasks: [
        V('How to build the IMPARFAIT in French // French conjugation course', 'CFSZqYHqnvA', 10, 'Repeat the endings: ais, ais, ait, ions, iez, aient.'),
        R('Imparfait = description, habit, background: « il faisait beau », « j\'allais au marché ». Passé composé = completed action: « j\'ai acheté du pain ».'),
        S('C\'était bien · Il faisait froid · J\'avais dix ans', 'Say three things about your childhood.'),
        W('Write 5 sentences about your childhood using the imparfait.'),
        A('Do the imparfait drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 32, title: 'Passé composé vs imparfait', focus: 'foreground vs background',
      minutes: 55, can: 'Tell a short story using both tenses correctly.',
      tasks: [
        V('French Imperfect Tense VS Passé Composé Tense', 'JK5OMjjAc8A', 10, 'Repeat every contrast pair.'),
        R('A sentence can hold both: « Je mangeais quand il est arrivé. » The imparfait sets the scene; the passé composé breaks it.'),
        S('Je mangeais quand le téléphone a sonné', 'Say it, then say it about a time that happened to you.'),
        W('Write a 6-sentence story about last weekend using at least two imparfaits and three passé composés.')
      ] },

    { d: 33, title: 'Object pronouns', focus: 'le, la, les, lui, leur',
      minutes: 50, can: 'Replace nouns with pronouns — the fastest way to sound less beginner.',
      tasks: [
        V('French Object Pronouns Explained: le, la, lui, leur, y, en', 'Fj2Q3jVGl3s', 11, 'Repeat each example sentence.'),
        R('le/la/les = the thing or person directly acted on. lui/leur = to someone. They go BEFORE the verb: « je lui parle ».'),
        S('Je le vois · Je lui parle · Je leur écris', 'Say each aloud, then replace a noun in your own sentence.'),
        W('Write 5 sentences with object pronouns.'),
        A('Do the pronoun drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 34, title: 'y and en', focus: 'two pronouns everyone forgets',
      minutes: 45, can: 'Say "there" and "some of it" the way a French speaker does.',
      tasks: [
        V('How And When To Use The French Pronouns Y And EN // French Grammar Course', 'HMVE1S4aRtU', 10, 'Repeat every example.'),
        R('y = "there" or "to it": « j\'y vais » (I\'m going there). en = "some / of it": « j\'en veux » (I want some).'),
        S('J\'y vais · J\'en ai deux · Je n\'en ai pas', 'Say each aloud.'),
        W('Write 4 sentences, two with y and two with en.'),
        L('15 minutes of slow French in the background.')
      ] },

    { d: 35, title: 'Week 5 review + a market vlog', focus: 'Consolidate the past + real listening',
      minutes: 55, can: 'Tell a past-tense story out loud for a minute.',
      tasks: [
        V('At a Typical French Market in Slow French | Super Easy French 167', '3jdRN1LZvSg', 12, 'First pass with subtitles, second pass without.'),
        S('Narrate your yesterday in 6 sentences, out loud, no notes', 'This is exactly what the writing Task 1 and speaking Task 1 ask you to do — 40 days earlier than most people try it.'),
        W('Write that narrative (90 words), then read it into the writing lab and analyse it.'),
        A('Open the Writing lab and analyse the text you just wrote', '#/writing')
      ] },

    /* ---------- WEEK 6 · Opinions and real input ---------- */
    { d: 36, title: 'Connectors', focus: 'd\'abord, ensuite, mais, donc, enfin',
      minutes: 50, can: 'Link your ideas instead of speaking in separate sentences.',
      tasks: [
        V('French Connectors for Beginners (A1)', 'UOnfYUryHtI', 10, 'Repeat every connector in a full sentence.'),
        R('Coherence is one of the four rubric criteria in the exam, and connectors are what an examiner can hear. Learn them now and they will be free marks for the next six months.'),
        S('d\'abord · ensuite · mais · donc · parce que · enfin', 'Say your day again, with a connector between each sentence.'),
        W('Rewrite your day-35 narrative, adding four connectors. Compare the two versions.')
      ] },

    { d: 37, title: 'Connectors A1 → B2', focus: 'cependant, en revanche, par ailleurs, en conclusion',
      minutes: 50, can: 'Sound structured, not just correct.',
      tasks: [
        V('Learn French Connectors (A1–B2) for Fluent French Conversation', '21rPAl7QiDk', 11, 'Repeat every example.'),
        S('Cependant · en revanche · par ailleurs · en conclusion · à mon sens', 'Say each at the start of a full sentence of your own.'),
        W('Write 5 sentences giving an opinion, each starting with a different connector.'),
        A('Review the "Opinion & argument" deck in the Flashcards decks', '#/flashcards')
      ] },

    { d: 38, title: 'Articles, deep dive', focus: 'definite, indefinite, partitive, and when to drop them',
      minutes: 45, can: 'Stop guessing between le, un and du.',
      tasks: [
        V('Understanding French articles: definite, indefinite and partitive', 'CvkiPiW32hc', 11, 'Repeat the examples.'),
        R('« Je mange le pain » = the specific bread · « Je mange du pain » = some bread · « Je n\'aime pas le pain » = bread in general.'),
        W('Write 6 sentences using le, un and du correctly, one of each in two different contexts.'),
        A('Do the article drills in the Grammar console', '#/lesson/g-present')
      ] },

    { d: 39, title: 'Listening day: breakfast in slow French', focus: 'Train the ear, not the eye',
      minutes: 45, can: 'Follow a complete slow French conversation.',
      tasks: [
        V('Having Breakfast in Slow French | Super Easy French 152', '40IAXVvjSDA', 10, 'Pass 1: French subtitles on. Pass 2: subtitles off. Pass 3: repeat each sentence out loud.'),
        R('The exam asks the question AFTER the audio, and plays the clip only once. From now on, watch each video once before reading subtitles — never the other way round.'),
        W('Write 5 sentences about your own breakfast, then say them.'),
        L('20 minutes of this video and the day-28 vlog in the background.')
      ] },

    { d: 40, title: 'Comprehensible input: a story in French', focus: 'Understand French with no translation',
      minutes: 45, can: 'Follow a story in French using drawings and gestures.',
      tasks: [
        V('The Drowned City of Damvauthier | French Story Listening', '9BNPl_yPISE', 15, 'No subtitles at first. Watch her draw and follow along. Then watch again with French subtitles.'),
        S('Retell the story in 4 simple sentences, out loud', 'Your version will be simpler than hers. That is fine — that is the point.'),
        L('15 minutes of French audio while doing chores.')
      ] },

    { d: 41, title: 'Read out loud with a teacher', focus: 'Pronouncing connected text',
      minutes: 45, can: 'Read a short French text aloud without freezing.',
      tasks: [
        V('Read and Pronounce French with me for Beginners! A1 Level', '_IURwE_NDyc', 12, 'Read along with her — actually out loud, not in your head.'),
        R('Reading aloud is the only exercise that trains spelling, pronunciation and rhythm simultaneously. Do it every day from now on, even for 5 minutes.'),
        W('Take one paragraph of your own writing and read it aloud twice, then record it.'),
        A('Review the "First words" deck in the Flashcards decks', '#/flashcards')
      ] },

    { d: 42, title: 'Week 6 review: your first real exam task', focus: 'Writing Task 1, 60–120 words',
      minutes: 55, can: 'Write a 90-word message in French — the shape of exam Task 1.',
      tasks: [
        V('French Connectors for Speaking and Writing', '_2yebgq94S0', 9, 'One more connector pass, aimed at writing.'),
        A('Open the Writing lab, choose a Task 1 prompt, and write 90–110 words. Analyse it.', '#/writing'),
        W('Then rewrite the same text with the fixes the analyser gave you.'),
        S('Read your text aloud. Then read it aloud again looking away.')
      ] },

    /* ---------- WEEK 7 · Bridge to B1 ---------- */
    { d: 43, title: 'First intermediate listening', focus: 'innerFrench E01',
      minutes: 50, can: 'Understand a slow, natural monologue on learning a language.',
      tasks: [
        V('innerFrench — E01 Apprendre le français naturellement', 'MHoDEP-rF4c', 20, 'This is your first B1 input. Do not expect to understand everything — aim for the main idea.'),
        R('Listening rule: if you understand less than half after two minutes, drop back a level. If you understand almost everything, speed the video to 1.25×.'),
        W('Write the three ideas you understood, in French or English.'),
        L('Repeat the episode once more later in the day, with French subtitles.')
      ] },

    { d: 44, title: 'Reading aloud at A2', focus: 'Hobbies and connected speech',
      minutes: 45, can: 'Read an A2 text aloud at a steady pace.',
      tasks: [
        V('Learn To Read French With Me | A2 Level | Hobbies in French', 'bg4XDq1_j4s', 12, 'Read along out loud.'),
        W('Write 80 words about your hobbies, then read it aloud.'),
        S('Say what you like and dislike, using « j\'aime », « je n\'aime pas », « je préfère ».')
      ] },

    { d: 45, title: 'A question a day', focus: '1 jour, 1 question — short native content',
      minutes: 45, can: 'Follow a 2-minute native video designed for French teenagers.',
      tasks: [
        V('C\'est quoi la nationalité française ? — 1 jour, 1 question', 'yoTlEKB_4Ng', 5, 'Short, animated, clear. Watch twice.'),
        R('1 jour, 1 question is a native channel made for French children — which makes it perfect B1 input. One video a day from here on.'),
        W('Summarise the video in 4 French sentences.'),
        A('Review the "Everyday B1" deck in the Flashcards decks', '#/flashcards')
      ] },

    { d: 46, title: 'A lesson entirely in French (1)', focus: 'Français avec Pierre — débutants',
      minutes: 50, can: 'Follow a real lesson with no English.',
      tasks: [
        V('Cours de Français Gratuit pour Débutants (1) — Français avec Pierre', '2sCXhPefmz8', 15, 'He teaches in French with a whiteboard. It is designed to be understood without English.'),
        W('Write 5 sentences using what the lesson covered.'),
        S('Say them out loud twice.')
      ] },

    { d: 47, title: 'A lesson entirely in French (2)', focus: 'Français avec Pierre — suite',
      minutes: 50, can: 'Follow a second French-only lesson.',
      tasks: [
        V('Cours de Français Gratuit pour Débutants (2) — Français avec Pierre', 'SjuQIoaiAQo', 15, 'Keep going — this is your bridge out of English-language instruction.'),
        W('Write 5 sentences with the new structure.'),
        A('Do two Grammar console lessons and their drills', '#/lesson/g-present')
      ] },

    { d: 48, title: 'Speaking day: record yourself', focus: 'Task 1 fact bank, out loud',
      minutes: 45, can: 'Talk about yourself for 2 minutes without stopping.',
      tasks: [
        V('French Speaking Practice for Beginners | 15-Minute Repeat After Me', 'dFrRfyMhH1k', 15, 'Say every line out loud with her. No writing, no notes — just mouth.'),
        A('Open the Speaking studio, Tâche 1, and read the 20 questions. Record a 2-minute answer run.', '#/speaking'),
        S('Answer 8 of those questions out loud, 25 seconds each', 'Record it. Listen back. Count the « euh ».'),
        R('Do NOT write sentences and read them. The exam penalises reciting: a memorised text can be marked "A1 non atteint". Prepare facts, not scripts.'),
        W('Note three things to fix: one pronunciation, one grammar, one vocabulary.')
      ] },

    { d: 49, title: 'Week 7 review', focus: 'Write 100 words, record a minute',
      minutes: 55, can: 'Produce a 100-word text and a 1-minute spoken answer.',
      tasks: [
        A('Write a 100-word Task 2 style text in the Writing lab, then analyse it', '#/writing'),
        S('Speak for 1 minute about your work or studies, recorded'),
        V('Easy French: Essential Shops in a Parisian Neighborhood (Slow French)', 'PdmdX9tvJB4', 10, 'Pure listening. Note five words you did not know.')
      ] },

    /* ---------- WEEK 8 · Consolidate ---------- */
    { d: 50, title: 'Coffee Break French', focus: 'A different teacher, the same basics',
      minutes: 45, can: 'Greet and introduce yourself with a second, independent set of phrases.',
      tasks: [
        V('Greetings in French | Coffee Break French Podcast S1E02', 'rgRrgpQBxcM', 12, 'A podcast-style lesson — great for listening while walking.'),
        V('Introducing yourself in French | Coffee Break French S1E03', 'QNcdZMMefIw', 12, 'Follow-up episode.'),
        S('Introduce yourself in one long turn, out loud, 45 seconds'),
        W('Write your introduction (80 words) and check it in the writing lab.')
      ] },

    { d: 51, title: 'Slow French conversation', focus: 'Two people talking at a natural-slow pace',
      minutes: 45, can: 'Follow a full conversation between two speakers.',
      tasks: [
        V('Everyday Conversation In Slow French | Super Easy French 161', 'aMx0d42wzBs', 12, 'Subtitles on, then off.'),
        W('Write down 6 expressions you heard and want to keep. Add them as cards in the Flashcards decks.'),
        A('Review the "Work, money & immigration" deck in the Flashcards decks', '#/flashcards')
      ] },

    { d: 52, title: 'Reading A2', focus: 'My last holiday',
      minutes: 45, can: 'Read a past-tense text aloud at a natural pace.',
      tasks: [
        V('Learn To Read French With Me! A2 Level | My last holiday', 'BFjAUG6zc_g', 12, 'Read along out loud.'),
        W('Write 90 words about your last holiday using passé composé + imparfait.'),
        S('Tell the story out loud, no notes.')
      ] },

    { d: 53, title: 'Grammar consolidation', focus: 'Close the gaps',
      minutes: 50, can: 'Pass the drills for the structures you have learned.',
      tasks: [
        V('Practise your French Group 1 "-er" verbs', '6mP9z2XzfLk', 9, 'A drilling session — pause and answer before she does.'),
        A('Grammar console: do the drills for lessons 1, 2, 3 and 4', '#/lesson/g-present'),
        A('Open your Mistake log and fix the three most frequent mistakes', '#/progress?tab=mistakes'),
        W('Write one correct sentence for each error in your log.')
      ] },

    { d: 54, title: 'Timed writing', focus: 'Task 1 under the clock',
      minutes: 45, can: 'Write 90–110 words in 15 minutes.',
      tasks: [
        V('TCF Canada - Expression écrite - Tâche 1', 'AFVi6PTCldE', 12, 'The real task, explained. Watch how she plans before writing.'),
        A('Writing lab: Task 1, start the timer, write, analyse', '#/writing'),
        R('Word count is a hard rule: 60–120 words for Task 1. Under the minimum, the task can be voided. Aim for 90–110.'),
        W('Rewrite the text from the analyser\'s fixes — the rewrite is where the score rises.')
      ] },

    { d: 55, title: 'Timed speaking', focus: 'Task 1 under the clock',
      minutes: 45, can: 'Speak for 2 minutes on personal topics without a script.',
      tasks: [
        V('TCF | Speaking Test Simulation: Task 1', 'xBx9AZVhP5Q', 12, 'Watch the simulation, then do the same task yourself.'),
        A('Speaking studio: Tâche 1 with the 2:00 timer, recorded', '#/speaking'),
        S('Listen back and write down every word you could not find'),
        W('Look up those words and add them to your Flashcards decks as your own cards.')
      ] },

    { d: 56, title: 'Dictation day', focus: 'Hear it, write it, check it',
      minutes: 50, can: 'Write down a slow French sentence you hear, correctly.',
      tasks: [
        V('100 French Words, Expressions & Sentences Every Beginner Should Know', '__Cu2nwgAjA', 12, 'Pause after each sentence and write what you hear, then check against the subtitles.'),
        R('Dictation is the single best exercise for the gap between sound and spelling — and in French that gap is wide. Ten minutes a day.'),
        W('Write 5 sentences you heard, from memory.'),
        A('Review any deck due in the Flashcards decks', '#/flashcards')
      ] },

    /* ---------- DAYS 57–60 · Your first taste of the exam ---------- */
    { d: 57, title: 'First exam-format listening set', focus: 'Practice mode, no pressure',
      minutes: 45, can: 'Complete a TCF Canada-format listening set.',
      tasks: [
        V('TCF Canada Compréhension Orale: Comment réussir (1 seule écoute !)', 'eH9RAFubkA4', 12, 'The one-listen rule and how to survive it.'),
        A('Listening: run Set A in PRACTICE mode — audio plays once, the question comes after', '#/listening'),
        R('This is what the real exam does: the clip plays once and the question appears afterwards. Expect it to feel fast. That is normal at day 57.'),
        W('Write down the three questions you got wrong and why you missed them.'),
        A('Add your misses to the Mistake log', '#/progress?tab=mistakes')
      ] },

    { d: 58, title: 'First exam-format reading set', focus: 'Practice mode, evidence hunting',
      minutes: 45, can: 'Complete a TCF Canada-format reading set.',
      tasks: [
        V('TCF Canada Explained in 5 Minutes | Structure, Scoring & Tips', 'zU3nE2Ag2Ks', 6, 'The whole exam in five minutes — keep the scoring rules in mind.'),
        A('Reading: run Set A in PRACTICE mode', '#/reading'),
        R('Method: read the question first, find the one sentence that answers it, then eliminate options that say more than the text does.'),
        W('For each miss, write the evidence sentence from the text.'),
        A('Add your misses to the Mistake log', '#/progress?tab=mistakes')
      ] },

    { d: 59, title: 'First full writing task', focus: 'Task 1, 15 minutes, scored',
      minutes: 45, can: 'Complete an exam writing task and read your own analysis report.',
      tasks: [
        V('TCF Canada – Written Expression Task 1 | Complete Simulation + Method', 'QiNZfujuqe4', 15, 'Watch the method, then write your own version under the clock.'),
        A('Writing lab: Task 1, timed, then read the report carefully', '#/writing'),
        W('Rewrite the text using the prioritised fixes.'),
        S('Read the rewrite out loud.')
      ] },

    { d: 60, title: 'Graduate to the 26-week plan', focus: 'Set up the engine that takes you to NCLC 7',
      minutes: 55, can: 'Sit your baseline diagnostic and start the real plan.',
      tasks: [
        V('What is the TCF Canada? Test description', 'TV9r7rDFSIk', 8, 'What you are actually being scored on, before you sit your baseline.'),
        A('Run the Diagnostic (25 minutes, all four skills) — this sets your real starting point', '#/onboarding?redo=1'),
        A('Then open your Dashboard: the 26-week plan will be weighted to your weakest skill', '#/home'),
        R('From here on, the daily loop is: what the dashboard tells you today → do it timed → log it → put the misses in the error log. Re-test the diagnostic monthly and the plan re-weights itself.'),
        W('Write down your exam date. Book it. The plan works backwards from it.'),
        A('Open the Library to see the free banks for real exam audio', '#/resources')
      ] }
  ];

  /* ---------- the five rules of the 60 days ---------- */
  const RULES = [
    { t: 'Speak out loud every single day — from day 1', d: 'Not in your head. Your mouth has to learn the sounds; reading silently only trains your eye. Every video: repeat the phrases aloud, twice.' },
    { t: 'One video, three passes', d: 'Pass 1: watch with French subtitles. Pass 2: pause after every sentence and repeat it. Pass 3: watch again with subtitles off. Never start with English subtitles — you will read English while French plays as noise.' },
    { t: 'Write by hand, then type', d: 'Handwriting fixes spelling. Typing fixes the accent keys — which you will need in the computer-based writing test.' },
    { t: 'Ten new words a day, always with the article', d: 'Not « table » but « la table ». Not « livre » but « le livre ». Gender is graded, and learning it later costs three times the effort.' },
    { t: 'Log every day', d: 'The streak on your dashboard is the accountability mechanism. Missing one day is fine. Missing three is how the six months become a year.' }
  ];

  window.DATA_ZERO = {
    meta: {
      title: 'Start from Zero',
      days: 60,
      hoursTotal: 31,
      blurb: 'Sixty days, one video a day, 30–45 minutes with a few longer days. About 31 hours of guided work in total. By day 60 you can introduce yourself, describe your day, talk about the past, ask any question three ways, write 100 words, and you will have sat your first exam-format tasks.',
      warning: 'This is the on-ramp, not the exam course. It replaces the first 8 weeks of the 26-week plan. After day 60 you run the Diagnostic and start the roadmap at the right week.'
    },
    SOUND_RULES, PHRASES, WEEKDAYS, ACCENTS, DAYS, RULES
  };
})();
