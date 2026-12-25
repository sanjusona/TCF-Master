/* ============================================================
   data/learn.js — "From the Alphabet to Reading": the practice
   ladder, from the French alphabet to read-aloud passages.
   Every item is original; every video link is verified from the
   channel's own page (hand-checked December 2026).
   Method: watch the video once → listen → repeat 3× out loud →
   mark done. Shadowing: speak along with the audio, 1–2 seconds
   behind. Nothing here is AI-generated speech; the TTS button just
   reads the French text aloud in the browser's French voice.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- verified YouTube videos (channel · length · note) ---------- */
  const VIDEOS = [
    { id: 'PaOVHdpRAK8', title: 'The French Alphabet (French Essentials Lesson 3)', ch: 'Learn French With Alexa', min: 9,  note: 'Say each letter after her. Then do the whole alphabet alone, twice.' },
    { id: 'OGkbK9-_BRE', title: 'The French alphabet — short version', ch: 'Learn French With Alexa', min: 4, note: 'A quicker repeat pass. Listen twice and say it with her.' },
    { id: '0mC2zRtx8h8', title: 'Vowel Sounds in French', ch: 'Learn French With Alexa', min: 4, note: 'The mouth shape for each vowel. Pause and repeat each one.' },
    { id: 'MrjMJ_PAlB8', title: 'How to pronounce R in French', ch: 'Learn French With Alexa', min: 4, note: 'Do the pencil exercise — ten reps of the R sound.' },
    { id: '7VOhQ2V4E14', title: 'French accents — part 1 (é, è)', ch: 'Learn French With Alexa', min: 9, note: 'Accent aigu vs grave. Which letters carry them, in which direction.' },
    { id: 'Q9jE16C_V7U', title: 'French accents — part 2 (ê, circumflex)', ch: 'Learn French With Alexa', min: 5, note: 'The hat accent: forêt, fête, hôpital.' },
    { id: '81_IUit_LLA', title: 'Master the 4 French Nasal Vowels: AN IN ON UN', ch: 'Perfect French with Dylane', min: 15, note: 'The single most useful pronunciation video for a beginner. Listen slowly.' },
    { id: '__Cu2nwgAjA', title: '100 French Words, Expressions & Sentences', ch: 'Easy French', min: 14, note: 'Pause after each phrase and write what you hear, then check.' },
    { id: 'dFrRfyMhH1k', title: 'French Speaking Practice — 15-Minute Repeat After Me', ch: 'Perfect French with Dylane', min: 15, note: 'This is your shadowing lesson: repeat each word, then each sentence, then read along.' },
    { id: '_IURwE_NDyc', title: 'Read and Pronounce French with Me — A1 | La musique', ch: 'Learn French With Alexa', min: 11, note: 'A1 reading aloud, with the sound map under every word.' },
    { id: 'bg4XDq1_j4s', title: 'Learn To Read French With Me — A2 | Hobbies', ch: 'Learn French With Alexa', min: 12, note: 'A2 reading, slower. Pause and repeat each sentence.' },
    { id: 'BFjAUG6zc_g', title: 'Learn To Read French With Me — A2 | My last holiday', ch: 'Learn French With Alexa', min: 13, note: 'A2 reading, the past tense. Follow along out loud.' }
  ];

  /* ---------- L1 · the alphabet: letter name + how it sounds ---------- */
  const ALPHABET = [
    { l: 'A', say: 'ah', en: 'A' }, { l: 'B', say: 'bé', en: 'B' }, { l: 'C', say: 'cé', en: 'C' },
    { l: 'D', say: 'dé', en: 'D' }, { l: 'E', say: 'euh', en: 'E' }, { l: 'F', say: 'effe', en: 'F' },
    { l: 'G', say: 'gé', en: 'G' }, { l: 'H', say: 'ache', en: 'H' }, { l: 'I', say: 'i', en: 'I' },
    { l: 'J', say: 'ji', en: 'J' }, { l: 'K', say: 'ka', en: 'K' }, { l: 'L', say: 'elle', en: 'L' },
    { l: 'M', say: 'emme', en: 'M' }, { l: 'N', say: 'enne', en: 'N' }, { l: 'O', say: 'o', en: 'O' },
    { l: 'P', say: 'pé', en: 'P' }, { l: 'Q', say: 'ku', en: 'Q' }, { l: 'R', say: 'erre', en: 'R' },
    { l: 'S', say: 'esse', en: 'S' }, { l: 'T', say: 'té', en: 'T' }, { l: 'U', say: 'u', en: 'U' },
    { l: 'V', say: 'vé', en: 'V' }, { l: 'W', say: 'double vé', en: 'W' }, { l: 'X', say: 'iks', en: 'X' },
    { l: 'Y', say: 'i grec', en: 'Y' }, { l: 'Z', say: 'zède', en: 'Z' }
  ];

  /* ---------- L2 · the five accents — and why they are not decoration ---------- */
  const ACCENTS = [
    { a: 'é', name: 'accent aigu', say: 'ay', ex: 'café · école · été', exSay: 'ka-FAY · ay-KOL · ay-TAY', note: 'é = "ay". The accent changes the sound, not the spelling.' },
    { a: 'è', name: 'accent grave', say: 'eh', ex: 'père · très · après', exSay: 'PEHR · TREH · a-PREH', note: 'è = "eh" — the sound of « eh » in « bed ».' },
    { a: 'ê', name: 'accent circonflexe', say: 'eh', ex: 'forêt · fête · hôtel', exSay: 'fo-REH · FET · o-TEL', note: 'ê = "eh". Old French spelling: the hat replaces a silent S.' },
    { a: 'ç', name: 'cédille', say: 's', ex: 'ça · garçon · français', exSay: 'sa · gar-SON · fron-SEH', note: 'ç = "s" — and it exists to keep the "s" before a, o, u.' },
    { a: 'ë / ï', name: 'tréma', say: 'both vowels', ex: 'Noël · naïf · maïs', exSay: 'no-EL · na-EEF · MAY-s', note: 'The diaeresis says: "two sounds, not one".' },
    { a: 'ô', name: 'accent circonflexe', say: 'oh', ex: 'hôpital · côte · sûr', exSay: 'o-PI-tal · KOT · SEW', note: 'ô = "oh". Like « o » in « hope ».' }
  ];

  /* ---------- L3 · the sounds that don't exist in English ---------- */
  const SOUNDS = [
    { id: 'final', name: 'Final consonants are usually silent',
      mouth: 'Let the letter at the end disappear — do not say it.',
      ex: [{ fr: 'salut', say: 'sa-LU' }, { fr: 'petit', say: 'puh-TEE' }, { fr: 'vous', say: 'voo' }],
      note: 'Exceptions: c, r, f, l are often sounded (avec → a-VEK, bonjour → bon-ZHOOR).',
      video: '0mC2zRtx8h8' },
    { id: 'r', name: 'The R comes from the throat',
      mouth: 'Gargle lightly at the back of your throat — never an English "r".',
      ex: [{ fr: 'merci', say: 'mair-SEE' }, { fr: 'Paris', say: 'pa-REE' }, { fr: 'trois', say: 'trwah' }],
      note: 'This is the first sound that scares everyone. Alexa shows you the pencil trick.',
      video: 'MrjMJ_PAlB8' },
    { id: 'u', name: 'U — the sound with no English equivalent',
      mouth: 'Say "ee" while pursed forward as if whistling.',
      ex: [{ fr: 'tu', say: 'TOO' }, { fr: 'rue', say: 'roo' }, { fr: 'plus', say: 'ploo' }],
      note: 'tu · rue · vu · plus · je suis — all make the U sound.',
      video: '0mC2zRtx8h8' },
    { id: 'nasal', name: 'Nasal vowels — do not finish the n',
      mouth: 'Air goes out through your nose, and you stop before closing the n.',
      ex: [{ fr: 'bon', say: 'BON' }, { fr: 'vin', say: 'VEN' }, { fr: 'un', say: 'UN' }],
      note: 'an / on / in / un — air through the nose. « bon » is not « bonn ».',
      video: '81_IUit_LLA' },
    { id: 'liaison', name: 'Liaison — words linking',
      mouth: 'A silent final consonant wakes up as a z or an n before a vowel.',
      ex: [{ fr: 'les amis', say: 'lay-z-MEE' }, { fr: 'vous avez', say: 'voo-za-VAY' }, { fr: 'un enfant', say: 'un-non-FON' }],
      note: 'This is why French sounds fast. You will hear it in every phrase.',
      video: '0mC2zRtx8h8' },
    { id: 'accente', name: 'é / è / ê vs e — accents change the sound',
      mouth: 'Watch the accent mark, then watch the mouth shape.',
      ex: [{ fr: 'café', say: 'ka-FAY' }, { fr: 'père', say: 'PEHR' }, { fr: 'je', say: 'zhuh' }],
      note: 'café (ay) · père (eh) · je (zhuh) — three different sounds.',
      video: '7VOhQ2V4E14' },
    { id: 'stress', name: 'Stress the LAST syllable of a phrase',
      mouth: 'Keep everything flat until the end, then lift.',
      ex: [{ fr: 'comment allez-vous', say: 'ko-mon ta-lay VOO' }, { fr: 'un petit café', say: 'un ptee ka-FAY' }, { fr: 'je comprends', say: 'zhuh kom-pron' }],
      note: 'English stresses syllables. French stresses the end of the whole phrase.',
      video: '0mC2zRtx8h8' },
    { id: 'c', name: 'c = "k" · ç = "s" · c before e/i = "s"',
      mouth: 'Back of the tongue for k, front teeth for s.',
      ex: [{ fr: 'ça va', say: 'sa VA' }, { fr: 'merci', say: 'mair-SEE' }, { fr: 'car', say: 'KAR' }],
      note: 'ça (sa) · merci (mair-SEE) · car (KAR) — same letter, three outcomes.',
      video: 'Q9jE16C_V7U' }
  ];

  /* ---------- L4 · words — five banks of ten, with the accent ---------- */
  const WORD_BANKS = [
    { id: 'w-survival', name: 'Survival', level: 'A0', blurb: 'The words you need on day one.', words: [
      { fr: 'bonjour', say: 'bon-ZHOOR', en: 'hello' }, { fr: 'merci', say: 'mair-SEE', en: 'thank you' },
      { fr: 'oui', say: 'wee', en: 'yes' }, { fr: 'non', say: 'non', en: 'no' },
      { fr: 'pardon', say: 'par-DON', en: 'sorry / excuse me' }, { fr: 'ça va', say: 'sa VA', en: 'how are you?' },
      { fr: 'au revoir', say: 'oh vuh-WAHR', en: 'goodbye' }, { fr: 'je m\'appelle', say: 'zhuh ma-PELL', en: 'my name is' },
      { fr: 'je suis', say: 'zhuh SWEE', en: 'I am' }, { fr: 's\'il vous plaît', say: 'seel voo PLEH', en: 'please (formal)' }
    ]},
    { id: 'w-accents', name: 'With accents', level: 'A0', blurb: 'Every word carries an accent that changes the sound.', words: [
      { fr: 'café', say: 'ka-FAY', en: 'coffee' }, { fr: 'école', say: 'ay-KOL', en: 'school' },
      { fr: 'père', say: 'PEHR', en: 'father' }, { fr: 'hôtel', say: 'o-TEL', en: 'hotel' },
      { fr: 'fête', say: 'FET', en: 'party / festival' }, { fr: 'hôpital', say: 'o-PI-tal', en: 'hospital' },
      { fr: 'après', say: 'a-PREH', en: 'after' }, { fr: 'forêt', say: 'fo-REH', en: 'forest' },
      { fr: 'été', say: 'ay-TAY', en: 'summer' }, { fr: 'garçon', say: 'gar-SON', en: 'boy' }
    ]},
    { id: 'w-sounds', name: 'Nasal & r & u', level: 'A1', blurb: 'The sounds that scare everyone — practiced on real words.', words: [
      { fr: 'bon', say: 'BON', en: 'good' }, { fr: 'vin', say: 'VEN', en: 'wine' },
      { fr: 'un', say: 'UN', en: 'one' }, { fr: 'maman', say: 'ma-MAN', en: 'mum' },
      { fr: 'comment', say: 'kom-MON', en: 'how' }, { fr: 'Paris', say: 'pa-REE', en: 'Paris' },
      { fr: 'trois', say: 'trwah', en: 'three' }, { fr: 'merci', say: 'mair-SEE', en: 'thank you' },
      { fr: 'rue', say: 'roo', en: 'street' }, { fr: 'je suis', say: 'zhuh SWEE', en: 'I am' }
    ]},
    { id: 'w-numbers', name: 'Numbers 1–20', level: 'A0', blurb: 'The French counting system — with the stress on 20.', words: [
      { fr: 'un', say: 'UHN', en: 'one' }, { fr: 'deux', say: 'duh', en: 'two' },
      { fr: 'trois', say: 'trwah', en: 'three' }, { fr: 'quatre', say: 'KAT-ruh', en: 'four' },
      { fr: 'cinq', say: 'sank', en: 'five' }, { fr: 'six', say: 'sees', en: 'six' },
      { fr: 'sept', say: 'set', en: 'seven' }, { fr: 'huit', say: 'weet', en: 'eight' },
      { fr: 'neuf', say: 'nuhf', en: 'nine' }, { fr: 'dix', say: 'deez', en: 'ten' }
    ]},
    { id: 'w-questions', name: 'Directions & questions', level: 'A1', blurb: 'Ask and get around — the seven most useful words.', words: [
      { fr: 'où', say: 'oo', en: 'where' }, { fr: 'comment', say: 'ko-MON', en: 'how' },
      { fr: 'pourquoi', say: 'poor-KWAH', en: 'why' }, { fr: 'combien', say: 'kom-BYEN', en: 'how much' },
      { fr: 'quand', say: 'kon', en: 'when' }, { fr: 'oui', say: 'wee', en: 'yes' },
      { fr: 'à droite', say: 'a DRWAT', en: 'to the right' }, { fr: 'à gauche', say: 'a GOHSH', en: 'to the left' },
      { fr: 'tout droit', say: 'too DRWAH', en: 'straight ahead' }, { fr: 'la gare', say: 'la GAR', en: 'the station' }
    ]}
  ];

  /* ---------- L5 · phrases — sixteen, the most-used in a conversation ---------- */
  const PHRASES = [
    { fr: 'Bonjour, comment allez-vous ?', say: 'bon-ZHOOR, ko-mon ta-lay VOO', en: 'Hello, how are you? (formal)' },
    { fr: 'Ça va, merci. Et toi ?', say: 'sa VA, mair-SEE. ay TOY', en: 'Good, thanks. And you?' },
    { fr: 'Je m\'appelle…', say: 'zhuh ma-PELL', en: 'My name is…' },
    { fr: 'Je suis étudiant(e).', say: 'zhuh SWEE ety-dyuh', en: 'I am a student.' },
    { fr: 'J\'habite à Toronto.', say: 'zha-BEET a to-ron', en: 'I live in Toronto.' },
    { fr: 'Je travaille dans un hôpital.', say: 'zhuh tra-VIE don un o-PI-tal', en: 'I work in a hospital.' },
    { fr: 'S\'il vous plaît, répétez.', say: 'seel voo PLEH, ray-pay-TAY', en: 'Please, repeat. (formal)' },
    { fr: 'Je ne comprends pas. Pouvez-vous répéter ?', say: 'zhuh nuh kom-pron PA. poo-vay voo ray-pay-TAY', en: 'I don\'t understand. Can you repeat?' },
    { fr: 'Parlez plus lentement, s\'il vous plaît.', say: 'par-lay ploo lon-TMON', en: 'Speak more slowly, please.' },
    { fr: 'Combien ça coûte ?', say: 'kom-byen sa KOOT', en: 'How much does it cost?' },
    { fr: 'Où est la gare ?', say: 'oo est la GAR', en: 'Where is the station?' },
    { fr: 'Aujourd\'hui il fait beau.', say: 'oh-zhoor-DWEE eh fay boh', en: 'Today it is nice.' },
    { fr: 'Je suis désolé(e).', say: 'zhuh swee de-zo-LAY', en: 'I am sorry.' },
    { fr: 'Merci beaucoup.', say: 'mair-SEE bo-KOO', en: 'Thank you very much.' },
    { fr: 'Au revoir.', say: 'oh vuh-WAHR', en: 'Goodbye.' },
    { fr: 'J\'apprends le français.', say: 'zha-PRON luh fron-SEH', en: 'I am learning French.' }
  ];

  /* ---------- L6 · short sentences — original, A1-level ---------- */
  const SENTENCES = [
    { fr: 'Je suis étudiant.', say: 'zhuh SWEE ety-dyuh', en: 'I am a student.' },
    { fr: 'J\'habite à Montréal.', say: 'zha-BEET a Moh-tan', en: 'I live in Montreal.' },
    { fr: 'Aujourd\'hui il fait beau.', say: 'oh-zhoor-DWEE eh fay boh', en: 'Today it is nice.' },
    { fr: 'Le matin, je bois un café.', say: 'luh ma-TAN, zhuh bwah oon ka-FAY', en: 'In the morning, I drink a coffee.' },
    { fr: 'Je travaille dans un cabinet comptable.', say: 'zhuh tra-VIE don un kab-yayn kom-ta-bul', en: 'I work in an accounting office.' },
    { fr: 'Hier, j\'ai travaillé jusqu\'à six heures.', say: 'ee-YEHR, zhaj tra-vee-AY joo-SKA six-hay-R', en: 'Yesterday, I worked until six.' },
    { fr: 'Demain, je dois aller au cinéma.', say: 'duh-MEN, zhuh dwah ZH-lay oh see-nay-MA', en: 'Tomorrow, I must go to the cinema.' },
    { fr: 'J\'aime la musique française.', say: 'zham lah myoos-kee fron-SAYZ', en: 'I like French music.' },
    { fr: 'Il est huit heures.', say: 'eh eh weet hay-R', en: 'It is eight o\'clock.' },
    { fr: 'Je parle un peu français.', say: 'zhuh parl un PEH fron-SEH', en: 'I speak a little French.' },
    { fr: 'Elle travaille à Paris.', say: 'el tra-VIE a pa-REE', en: 'She works in Paris.' },
    { fr: 'Nous allons au marché.', say: 'noo za-LON oh mar-SHAY', en: 'We are going to the market.' }
  ];

  /* ---------- L7 · read-aloud passages — graded, original ---------- */
  const PASSAGES = [
    { id: 'p1', level: 'A0', title: 'Mon quotidien', words: 24,
      text: 'Je m\'appelle Ana.\nJ\'habite à Montréal.\nJe suis étudiant.\nAujourd\'hui, je vais à l\'école.\nJe parle peu français.',
      gloss: 'My name is Ana. I live in Montreal. I am a student. Today, I am going to school. I speak little French.',
      qs: [
        { q: 'What is her name?', opts: ['Ana', 'Alice', 'Anna'], a: 0 },
        { q: 'What does she do today?', opts: ['Goes to school', 'Works in an office', 'Goes to the beach'], a: 0 }
      ] },
    { id: 'p2', level: 'A1', title: 'Ma journée', words: 34,
      text: 'Le matin, je me lève à sept heures.\nJe prends mon café et je lis trois pages.\nÀ midi, je mange avec mes collègues.\nLe soir, je travaille à domicile.\nJ\'aime quand il fait beau.',
      gloss: 'In the morning, I get up at seven. I take my coffee and read three pages. At noon, I eat with my colleagues. In the evening, I work from home. I like it when the weather is nice.',
      qs: [
        { q: 'What time does she get up?', opts: ['7:00', '9:00', '6:00'], a: 0 },
        { q: 'Where does she work in the evening?', opts: ['At home', 'In an office', 'At school'], a: 0 }
      ] },
    { id: 'p3', level: 'A2', title: 'Mes vacances', words: 38,
      text: 'L\'été dernier, je suis allé à La Rochelle.\nJ\'ai passé trois jours à la plage.\nJ\'ai nagé dans la mer, j\'ai mangé des glaces.\nLe soir, nous avons dîné à l\'hôtel.\nJ\'ai beaucoup aimé ce voyage.',
      gloss: 'Last summer, I went to La Rochelle. I spent three days at the beach. I swam in the sea, I ate ice cream. In the evening, we dined at the hotel. I loved this trip a lot.',
      qs: [
        { q: 'Where did he go?', opts: ['La Rochelle', 'Montréal', 'Paris'], a: 0 },
        { q: 'How many days did he spend at the beach?', opts: ['3', '5', '1'], a: 0 }
      ] },
    { id: 'p4', level: 'A2', title: 'Mon travail', words: 46,
      text: 'Je travaille dans un cabinet comptable à Toronto.\nJe reçois beaucoup de courriels chaque matin.\nÀ dix heures, j\'ouvre mon ordinateur.\nÀ midi, je mange avec mes collègues.\nEn fin de journée, je ferme mon ordinateur et je rentre à la maison.',
      gloss: 'I work in an accounting office in Toronto. I receive a lot of emails every morning. At ten o\'clock, I open my computer. At noon, I eat with my colleagues. At the end of the day, I close my computer and go home.',
      qs: [
        { q: 'What does he work in?', opts: ['An accounting office', 'A hospital', 'A school'], a: 0 },
        { q: 'What does he do at 10:00?', opts: ['Opens his computer', 'Goes home', 'Eats lunch'], a: 0 }
      ] }
  ];

  /* ---------- L8 · shadowing — slow-play sentences ---------- */
  const SHADOW = [
    { fr: 'Je m\'appelle Ana.', say: 'zhuh ma-PELL A-na', en: 'My name is Ana.' },
    { fr: 'J\'habite à Montréal.', say: 'zha-BEET a Moh-tan', en: 'I live in Montreal.' },
    { fr: 'Je suis étudiant.', say: 'zhuh SWEE ety-dyuh', en: 'I am a student.' },
    { fr: 'Aujourd\'hui il fait beau.', say: 'oh-zhoor-DWEE eh fay boh', en: 'Today it is nice.' },
    { fr: 'Le matin, je bois un café.', say: 'luh ma-TAN, zhuh bwah oon ka-FAY', en: 'In the morning, I drink a coffee.' },
    { fr: 'Hier, j\'ai travaillé jusqu\'à six heures.', say: 'ee-YEHR, zhaj tra-vee-AY joo-SKA six-hay-R', en: 'Yesterday, I worked until six.' },
    { fr: 'Demain, je dois aller au cinéma.', say: 'duh-MEN, zhuh dwah ZH-lay oh see-nay-MA', en: 'Tomorrow, I must go to the cinema.' },
    { fr: 'J\'aime la musique française.', say: 'zham lah myoos-kee fron-SAYZ', en: 'I like French music.' },
    { fr: 'L\'été dernier, j\'ai passé trois jours à la plage.', say: 'le-tay de-NYAY, zhaj pass-AY trwah jwar a la PLA-je', en: 'Last summer, I spent three days at the beach.' },
    { fr: 'J\'apprends le français.', say: 'zha-PRON luh fron-SEH', en: 'I am learning French.' }
  ];

  window.DATA_LEARN = { VIDEOS, ALPHABET, ACCENTS, SOUNDS, WORD_BANKS, PHRASES, SENTENCES, PASSAGES, SHADOW };
})();
