import type { DictationSentence, Lesson, Level, Song, Unit } from '@/lib/types';

export const LEVELS: Level[] = [
  { id: 'a1', label: 'A1', description: 'Débutant — présentations, nombres, situations simples', sortOrder: 1 },
  { id: 'a2', label: 'A2', description: 'Élémentaire — habitudes, passé courant, projets', sortOrder: 2 },
  { id: 'b1', label: 'B1', description: 'Intermédiaire — récits, opinions, voyages', sortOrder: 3 },
  { id: 'b2', label: 'B2', description: 'Avancé — arguments, nuances, professionnel', sortOrder: 4 },
  { id: 'c1', label: 'C1', description: 'Autonome — discours structurés, registres variés', sortOrder: 5 },
  { id: 'c2', label: 'C2', description: 'Maîtrise — compréhension fine, style complexe', sortOrder: 6 },
  { id: 'expert', label: 'Expert', description: 'Niveau propre à VoxAnglia — registres spécialisés et nuances culturelles', sortOrder: 7 },
];

export const UNITS: Unit[] = [
  { id: 'a1-u1', levelId: 'a1', title: 'Premiers mots', description: 'Se présenter, compter, remercier', sortOrder: 1 },
  { id: 'a1-u2', levelId: 'a1', title: 'Le quotidien', description: 'Famille, heures, demandes simples', sortOrder: 2 },
  { id: 'a2-u1', levelId: 'a2', title: 'Habitudes et passé', description: 'Routine, week-end, achats', sortOrder: 1 },
  { id: 'a2-u2', levelId: 'a2', title: 'Voyager', description: 'Transports, directions, projets', sortOrder: 2 },
  { id: 'b1-u1', levelId: 'b1', title: 'Raconter et donner son avis', description: 'Récits, opinions, désaccords polis', sortOrder: 1 },
  { id: 'b1-u2', levelId: 'b1', title: 'Voyages et échanges', description: 'Situations imprévues, négociation', sortOrder: 2 },
  { id: 'b2-u1', levelId: 'b2', title: 'Argumenter', description: 'Débats, nuances, expressions courantes', sortOrder: 1 },
  { id: 'b2-u2', levelId: 'b2', title: 'Monde professionnel', description: 'Réunions, courriels, entretiens', sortOrder: 2 },
  { id: 'c1-u1', levelId: 'c1', title: 'Discours structurés', description: 'Exposés, précision du vocabulaire', sortOrder: 1 },
  { id: 'c1-u2', levelId: 'c1', title: 'Registres variés', description: 'Formel, familier, ironique', sortOrder: 2 },
  { id: 'c2-u1', levelId: 'c2', title: 'Compréhension fine', description: 'Implicite, sous-entendus, style', sortOrder: 1 },
  { id: 'expert-u1', levelId: 'expert', title: 'Registres spécialisés', description: 'Légal, commercial, académique', sortOrder: 1 },
];

export const LESSONS: Lesson[] = [
  // ---------------- A1 · Unit 1 ----------------
  {
    id: 'a1-u1-l1',
    unitId: 'a1-u1',
    title: 'Hello, my name is Anna',
    objective: 'Se présenter et demander le prénom de quelqu’un.',
    summary: 'Vous savez dire votre nom, saluer et demander celui de quelqu’un.',
    note: 'En anglais britannique, « Hello » se prononce « hé-lo ». Le « h » est toujours prononcé.',
    sortOrder: 1,
    words: [
      { id: 'a1-u1-l1-w1', lessonId: 'a1-u1-l1', english: 'hello', french: 'bonjour', pronunciation: 'hé-LO', example: 'Hello, Tom!', exampleFr: 'Bonjour, Tom !' },
      { id: 'a1-u1-l1-w2', lessonId: 'a1-u1-l1', english: 'goodbye', french: 'au revoir', pronunciation: 'goudbaï', example: 'Goodbye, see you!', exampleFr: 'Au revoir, à bientôt !' },
      { id: 'a1-u1-l1-w3', lessonId: 'a1-u1-l1', english: 'my name is', french: 'je m’appelle', pronunciation: 'maï néïm iz', example: 'My name is Anna.', exampleFr: 'Je m’appelle Anna.' },
      { id: 'a1-u1-l1-w4', lessonId: 'a1-u1-l1', english: 'nice to meet you', french: 'enchanté(e)', pronunciation: 'naïs tou mite you', example: 'Nice to meet you, Anna.', exampleFr: 'Enchanté, Anna.' },
      { id: 'a1-u1-l1-w5', lessonId: 'a1-u1-l1', english: 'please', french: 's’il vous plaît', pronunciation: 'pliz', example: 'Please, repeat.', exampleFr: 'Répétez, s’il vous plaît.' },
      { id: 'a1-u1-l1-w6', lessonId: 'a1-u1-l1', english: 'thank you', french: 'merci', pronunciation: 'thank you', example: 'Thank you very much.', exampleFr: 'Merci beaucoup.' },
    ],
    dialogues: [
      { id: 'a1-u1-l1-d1', lessonId: 'a1-u1-l1', speaker: 'Anna', english: 'Hello! My name is Anna. What is your name?', french: 'Bonjour ! Je m’appelle Anna. Comment tu t’appelles ?', sortOrder: 1 },
      { id: 'a1-u1-l1-d2', lessonId: 'a1-u1-l1', speaker: 'Tom', english: 'Hi Anna, my name is Tom. Nice to meet you!', french: 'Salut Anna, je m’appelle Tom. Enchanté !', sortOrder: 2 },
      { id: 'a1-u1-l1-d3', lessonId: 'a1-u1-l1', speaker: 'Anna', english: 'Nice to meet you too, Tom.', french: 'Enchantée également, Tom.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a1-u1-l1-e1', lessonId: 'a1-u1-l1', type: 'match', prompt: 'Associez chaque mot anglais à sa traduction française.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'hello', french: 'bonjour' },
          { english: 'goodbye', french: 'au revoir' },
          { english: 'please', french: 's’il vous plaît' },
          { english: 'thank you', french: 'merci' },
        ] },
      },
      {
        id: 'a1-u1-l1-e2', lessonId: 'a1-u1-l1', type: 'choice', prompt: 'Choisissez la bonne réponse : « ____ is your name? »', sortOrder: 2,
        payload: { type: 'choice', sentence: '____ is your name?', choices: ['What', 'Who', 'Where'], answer: 'What' },
        explanation: '« What is your name? » signifie « Comment t’appelles-tu ? ».',
      },
      {
        id: 'a1-u1-l1-e3', lessonId: 'a1-u1-l1', type: 'fill', prompt: 'Complétez : « My ____ is Anna. »', sortOrder: 3,
        payload: { type: 'fill', sentence: 'My ___ is Anna.', answer: 'name' },
        explanation: '« My name is… » signifie « Je m’appelle… ».',
      },
      {
        id: 'a1-u1-l1-e4', lessonId: 'a1-u1-l1', type: 'order', prompt: 'Remettez les mots dans l’ordre.', sortOrder: 4,
        payload: { type: 'order', words: ['Nice', 'to', 'meet', 'you'], answer: 'Nice to meet you' },
      },
      {
        id: 'a1-u1-l1-e5', lessonId: 'a1-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Je m’appelle Anna. »', sortOrder: 5,
        payload: { type: 'write', sentence: 'Je m’appelle Anna.', answer: 'My name is Anna', alternatives: ['my name is anna'] },
        explanation: 'On dit « My name is Anna. » ou « I am Anna. ».',
      },
      {
        id: 'a1-u1-l1-e6', lessonId: 'a1-u1-l1', type: 'listen', prompt: 'Écoutez puis écrivez la phrase.', sortOrder: 6,
        payload: { type: 'write', sentence: 'Nice to meet you.', answer: 'Nice to meet you' },
        explanation: 'La phrase entendue était « Nice to meet you. ».',
      },
      {
        id: 'a1-u1-l1-e7', lessonId: 'a1-u1-l1', type: 'dialogue', prompt: 'Suivez le dialogue : on vous demande votre prénom.', sortOrder: 7,
        payload: { type: 'write', sentence: 'Hello! What is your name?', answer: 'My name is', alternatives: ['my name is', 'i am'] },
        explanation: 'Répondez simplement : « My name is… » ou « I am… ».',
      },
    ],
  },
  {
    id: 'a1-u1-l2',
    unitId: 'a1-u1',
    title: 'Numbers 1 to 20',
    objective: 'Compter de 1 à 20 et donner son numéro de téléphone.',
    summary: 'Vous connaissez les nombres de 1 à 20 et savez épeler un numéro.',
    sortOrder: 2,
    words: [
      { id: 'a1-u1-l2-w1', lessonId: 'a1-u1-l2', english: 'one', french: 'un', pronunciation: 'ouanne' },
      { id: 'a1-u1-l2-w2', lessonId: 'a1-u1-l2', english: 'two', french: 'deux', pronunciation: 'tou' },
      { id: 'a1-u1-l2-w3', lessonId: 'a1-u1-l2', english: 'three', french: 'trois', pronunciation: 'thrii' },
      { id: 'a1-u1-l2-w4', lessonId: 'a1-u1-l2', english: 'four', french: 'quatre', pronunciation: 'for' },
      { id: 'a1-u1-l2-w5', lessonId: 'a1-u1-l2', english: 'five', french: 'cinq', pronunciation: 'faïv' },
      { id: 'a1-u1-l2-w6', lessonId: 'a1-u1-l2', english: 'six', french: 'six', pronunciation: 'siks' },
      { id: 'a1-u1-l2-w7', lessonId: 'a1-u1-l2', english: 'seven', french: 'sept', pronunciation: 'sè-vene' },
      { id: 'a1-u1-l2-w8', lessonId: 'a1-u1-l2', english: 'eight', french: 'huit', pronunciation: 'éït' },
      { id: 'a1-u1-l2-w9', lessonId: 'a1-u1-l2', english: 'nine', french: 'neuf', pronunciation: 'naïne' },
      { id: 'a1-u1-l2-w10', lessonId: 'a1-u1-l2', english: 'ten', french: 'dix', pronunciation: 'ten' },
    ],
    dialogues: [
      { id: 'a1-u1-l2-d1', lessonId: 'a1-u1-l2', speaker: 'Agent', english: 'What is your phone number?', french: 'Quel est votre numéro de téléphone ?', sortOrder: 1 },
      { id: 'a1-u1-l2-d2', lessonId: 'a1-u1-l2', speaker: 'Anna', english: 'It is seven four five, two one two, three.', french: 'C’est le 745 212 3.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'a1-u1-l2-e1', lessonId: 'a1-u1-l2', type: 'match', prompt: 'Associez les nombres.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'one', french: 'un' },
          { english: 'two', french: 'deux' },
          { english: 'three', french: 'trois' },
          { english: 'five', french: 'cinq' },
        ] },
      },
      {
        id: 'a1-u1-l2-e2', lessonId: 'a1-u1-l2', type: 'choice', prompt: '« two + three = ? »', sortOrder: 2,
        payload: { type: 'choice', sentence: 'two + three = ____', choices: ['four', 'five', 'six'], answer: 'five' },
      },
      {
        id: 'a1-u1-l2-e3', lessonId: 'a1-u1-l2', type: 'fill', prompt: 'Complétez : « eight, ____, ten »', sortOrder: 3,
        payload: { type: 'fill', sentence: 'seven, eight, ___, ten', answer: 'nine' },
      },
      {
        id: 'a1-u1-l2-e4', lessonId: 'a1-u1-l2', type: 'listen', prompt: 'Écoutez puis écrivez le nombre en toutes lettres.', sortOrder: 4,
        payload: { type: 'write', sentence: 'seven', answer: 'seven' },
        explanation: 'Vous avez entendu « seven » (sept).',
      },
      {
        id: 'a1-u1-l2-e5', lessonId: 'a1-u1-l2', type: 'translate', prompt: 'Écrivez en anglais : « Cinq, s’il vous plaît. »', sortOrder: 5,
        payload: { type: 'write', sentence: 'Cinq, s’il vous plaît.', answer: 'Five, please' },
      },
    ],
  },
  {
    id: 'a1-u1-l3',
    unitId: 'a1-u1',
    title: 'Good morning!',
    objective: 'Saluer selon le moment de la journée et dire au revoir.',
    summary: 'Vous savez saluer le matin, l’après-midi et le soir.',
    note: '« Good night » s’emploie pour dire au revoir le soir, pas pour saluer.',
    sortOrder: 3,
    words: [
      { id: 'a1-u1-l3-w1', lessonId: 'a1-u1-l3', english: 'good morning', french: 'bonjour (le matin)', pronunciation: 'goud MOR-ning' },
      { id: 'a1-u1-l3-w2', lessonId: 'a1-u1-l3', english: 'good afternoon', french: 'bonjour (l’après-midi)', pronunciation: 'goud af-ter-NOON' },
      { id: 'a1-u1-l3-w3', lessonId: 'a1-u1-l3', english: 'good evening', french: 'bonsoir', pronunciation: 'goud EEV-ning' },
      { id: 'a1-u1-l3-w4', lessonId: 'a1-u1-l3', english: 'good night', french: 'bonne nuit', pronunciation: 'goud naït' },
      { id: 'a1-u1-l3-w5', lessonId: 'a1-u1-l3', english: 'see you tomorrow', french: 'à demain', pronunciation: 'sii you tou-MO-roou' },
    ],
    dialogues: [
      { id: 'a1-u1-l3-d1', lessonId: 'a1-u1-l3', speaker: 'Anna', english: 'Good morning, Tom! How are you?', french: 'Bonjour Tom ! Comment vas-tu ?', sortOrder: 1 },
      { id: 'a1-u1-l3-d2', lessonId: 'a1-u1-l3', speaker: 'Tom', english: 'I am fine, thank you. And you?', french: 'Je vais bien, merci. Et toi ?', sortOrder: 2 },
      { id: 'a1-u1-l3-d3', lessonId: 'a1-u1-l3', speaker: 'Anna', english: 'Very well, thank you. See you tomorrow!', french: 'Très bien, merci. À demain !', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a1-u1-l3-e1', lessonId: 'a1-u1-l3', type: 'match', prompt: 'Associez les salutations.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'good morning', french: 'bonjour (le matin)' },
          { english: 'good evening', french: 'bonsoir' },
          { english: 'good night', french: 'bonne nuit' },
          { english: 'see you tomorrow', french: 'à demain' },
        ] },
      },
      {
        id: 'a1-u1-l3-e2', lessonId: 'a1-u1-l3', type: 'choice', prompt: 'Il est 20 heures, vous dites…', sortOrder: 2,
        payload: { type: 'choice', sentence: 'It is 8 p.m. You say: ____', choices: ['Good morning', 'Good evening', 'Good night'], answer: 'Good evening' },
        explanation: '« Good evening » salue en soirée ; « Good night » sert à prendre congé.',
      },
      {
        id: 'a1-u1-l3-e3', lessonId: 'a1-u1-l3', type: 'fill', prompt: 'Complétez : « I am ____, thank you. »', sortOrder: 3,
        payload: { type: 'fill', sentence: 'I am ___, thank you.', answer: 'fine', alternatives: ['well', 'ok'] },
      },
      {
        id: 'a1-u1-l3-e4', lessonId: 'a1-u1-l3', type: 'order', prompt: 'Remettez les mots dans l’ordre.', sortOrder: 4,
        payload: { type: 'order', words: ['How', 'are', 'you'], answer: 'How are you' },
      },
      {
        id: 'a1-u1-l3-e5', lessonId: 'a1-u1-l3', type: 'translate', prompt: 'Écrivez en anglais : « Bonne nuit ! »', sortOrder: 5,
        payload: { type: 'write', sentence: 'Bonne nuit !', answer: 'Good night' },
      },
    ],
  },
  // ---------------- A1 · Unit 2 ----------------
  {
    id: 'a1-u2-l1',
    unitId: 'a1-u2',
    title: 'My family',
    objective: 'Présenter les membres de sa famille.',
    summary: 'Vous savez parler de votre famille simplement.',
    sortOrder: 1,
    words: [
      { id: 'a1-u2-l1-w1', lessonId: 'a1-u2-l1', english: 'mother', french: 'mère, maman', pronunciation: 'MO-dhe' },
      { id: 'a1-u2-l1-w2', lessonId: 'a1-u2-l1', english: 'father', french: 'père, papa', pronunciation: 'FAA-dhe' },
      { id: 'a1-u2-l1-w3', lessonId: 'a1-u2-l1', english: 'sister', french: 'sœur', pronunciation: 'SIS-te' },
      { id: 'a1-u2-l1-w4', lessonId: 'a1-u2-l1', english: 'brother', french: 'frère', pronunciation: 'BRO-dhe' },
      { id: 'a1-u2-l1-w5', lessonId: 'a1-u2-l1', english: 'family', french: 'famille', pronunciation: 'FÈ-me-li' },
    ],
    dialogues: [
      { id: 'a1-u2-l1-d1', lessonId: 'a1-u2-l1', speaker: 'Tom', english: 'This is my mother and this is my father.', french: 'Voici ma mère et voici mon père.', sortOrder: 1 },
      { id: 'a1-u2-l1-d2', lessonId: 'a1-u2-l1', speaker: 'Anna', english: 'Have you got a brother or a sister?', french: 'As-tu un frère ou une sœur ?', sortOrder: 2 },
      { id: 'a1-u2-l1-d3', lessonId: 'a1-u2-l1', speaker: 'Tom', english: 'Yes, I have got one sister.', french: 'Oui, j’ai une sœur.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a1-u2-l1-e1', lessonId: 'a1-u2-l1', type: 'match', prompt: 'Associez les mots de la famille.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'mother', french: 'mère' },
          { english: 'father', french: 'père' },
          { english: 'sister', french: 'sœur' },
          { english: 'brother', french: 'frère' },
        ] },
      },
      {
        id: 'a1-u2-l1-e2', lessonId: 'a1-u2-l1', type: 'fill', prompt: 'Complétez : « My mother’s daughter is my ____. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'My mother’s daughter is my ___.', answer: 'sister' },
      },
      {
        id: 'a1-u2-l1-e3', lessonId: 'a1-u2-l1', type: 'translate', prompt: 'Écrivez en anglais : « C’est ma sœur. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'C’est ma sœur.', answer: 'This is my sister' },
      },
      {
        id: 'a1-u2-l1-e4', lessonId: 'a1-u2-l1', type: 'order', prompt: 'Remettez les mots dans l’ordre.', sortOrder: 4,
        payload: { type: 'order', words: ['I', 'have got', 'one', 'brother'], answer: 'I have got one brother' },
      },
    ],
  },
  {
    id: 'a1-u2-l2',
    unitId: 'a1-u2',
    title: 'What time is it?',
    objective: 'Demander et donner l’heure.',
    summary: 'Vous savez demander l’heure et y répondre.',
    note: 'En anglais, on dit « o’clock » pour l’heure ronde : « seven o’clock ».',
    sortOrder: 2,
    words: [
      { id: 'a1-u2-l2-w1', lessonId: 'a1-u2-l2', english: 'what time is it?', french: 'quelle heure est-il ?', pronunciation: 'ouot taïm iz it' },
      { id: 'a1-u2-l2-w2', lessonId: 'a1-u2-l2', english: 'o’clock', french: 'heure (ronde)', pronunciation: 'o-KLOK' },
      { id: 'a1-u2-l2-w3', lessonId: 'a1-u2-l2', english: 'half past', french: 'et demie', pronunciation: 'haaf past' },
      { id: 'a1-u2-l2-w4', lessonId: 'a1-u2-l2', english: 'quarter past', french: 'et quart', pronunciation: 'KWOR-te past' },
      { id: 'a1-u2-l2-w5', lessonId: 'a1-u2-l2', english: 'now', french: 'maintenant', pronunciation: 'naou' },
    ],
    dialogues: [
      { id: 'a1-u2-l2-d1', lessonId: 'a1-u2-l2', speaker: 'Anna', english: 'Excuse me, what time is it?', french: 'Excuse-moi, quelle heure est-il ?', sortOrder: 1 },
      { id: 'a1-u2-l2-d2', lessonId: 'a1-u2-l2', speaker: 'Tom', english: 'It is half past seven.', french: 'Il est sept heures et demie.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'a1-u2-l2-e1', lessonId: 'a1-u2-l2', type: 'match', prompt: 'Associez les expressions de l’heure.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'half past seven', french: 'sept heures et demie' },
          { english: 'quarter past six', french: 'six heures et quart' },
          { english: 'ten o’clock', french: 'dix heures' },
          { english: 'now', french: 'maintenant' },
        ] },
      },
      {
        id: 'a1-u2-l2-e2', lessonId: 'a1-u2-l2', type: 'choice', prompt: 'Il est 7 h 30. On dit…', sortOrder: 2,
        payload: { type: 'choice', sentence: 'It is 7:30. ____', choices: ['half past seven', 'seven o’clock', 'quarter past seven'], answer: 'half past seven' },
      },
      {
        id: 'a1-u2-l2-e3', lessonId: 'a1-u2-l2', type: 'translate', prompt: 'Écrivez en anglais : « Quelle heure est-il ? »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Quelle heure est-il ?', answer: 'What time is it' },
      },
      {
        id: 'a1-u2-l2-e4', lessonId: 'a1-u2-l2', type: 'listen', prompt: 'Écoutez puis écrivez l’heure en toutes lettres.', sortOrder: 4,
        payload: { type: 'write', sentence: 'It is eight o’clock.', answer: 'eight o’clock', alternatives: ['eight oclock'] },
        explanation: 'Vous avez entendu « It is eight o’clock. ».',
      },
    ],
  },
  {
    id: 'a1-u2-l3',
    unitId: 'a1-u2',
    title: 'Can I have a coffee, please?',
    objective: 'Commander simplement dans un café.',
    summary: 'Vous savez commander et demander poliment.',
    sortOrder: 3,
    words: [
      { id: 'a1-u2-l3-w1', lessonId: 'a1-u2-l3', english: 'a coffee', french: 'un café', pronunciation: 'o KO-fi' },
      { id: 'a1-u2-l3-w2', lessonId: 'a1-u2-l3', english: 'a tea', french: 'un thé', pronunciation: 'o tii' },
      { id: 'a1-u2-l3-w3', lessonId: 'a1-u2-l3', english: 'water', french: 'eau', pronunciation: 'WO-te' },
      { id: 'a1-u2-l3-w4', lessonId: 'a1-u2-l3', english: 'how much', french: 'combien', pronunciation: 'haou modge' },
      { id: 'a1-u2-l3-w5', lessonId: 'a1-u2-l3', english: 'here you are', french: 'voilà / tenez', pronunciation: 'hiiar-you-aa' },
    ],
    dialogues: [
      { id: 'a1-u2-l3-d1', lessonId: 'a1-u2-l3', speaker: 'Anna', english: 'Can I have a coffee, please?', french: 'Puis-je avoir un café, s’il vous plaît ?', sortOrder: 1 },
      { id: 'a1-u2-l3-d2', lessonId: 'a1-u2-l3', speaker: 'Barista', english: 'Here you are. Anything else?', french: 'Voilà. Autre chose ?', sortOrder: 2 },
      { id: 'a1-u2-l3-d3', lessonId: 'a1-u2-l3', speaker: 'Anna', english: 'No, thank you. How much is it?', french: 'Non merci. Combien ça fait ?', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a1-u2-l3-e1', lessonId: 'a1-u2-l3', type: 'match', prompt: 'Associez les mots du café.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'a coffee', french: 'un café' },
          { english: 'a tea', french: 'un thé' },
          { english: 'water', french: 'eau' },
          { english: 'how much', french: 'combien' },
        ] },
      },
      {
        id: 'a1-u2-l3-e2', lessonId: 'a1-u2-l3', type: 'fill', prompt: 'Complétez : « Can I have a ____, please? » (café)', sortOrder: 2,
        payload: { type: 'fill', sentence: 'Can I have a ___, please?', answer: 'coffee' },
      },
      {
        id: 'a1-u2-l3-e3', lessonId: 'a1-u2-l3', type: 'choice', prompt: 'Le serveur vous tend la commande, il dit…', sortOrder: 3,
        payload: { type: 'choice', sentence: 'The barista gives your order. He says: ____', choices: ['Here you are', 'How much', 'Good night'], answer: 'Here you are' },
      },
      {
        id: 'a1-u2-l3-e4', lessonId: 'a1-u2-l3', type: 'translate', prompt: 'Écrivez en anglais : « Un thé, s’il vous plaît. »', sortOrder: 4,
        payload: { type: 'write', sentence: 'Un thé, s’il vous plaît.', answer: 'A tea, please' },
      },
    ],
  },
  // ---------------- A2 · Unit 1 ----------------
  {
    id: 'a2-u1-l1',
    unitId: 'a2-u1',
    title: 'My daily routine',
    objective: 'Décrire sa journée avec le présent simple.',
    summary: 'Vous savez raconter vos habitudes quotidiennes.',
    note: 'À la troisième personne (he/she), le verbe prend un « -s » : « she works ».',
    sortOrder: 1,
    words: [
      { id: 'a2-u1-l1-w1', lessonId: 'a2-u1-l1', english: 'usually', french: 'habituellement', pronunciation: 'YOU-joua-li' },
      { id: 'a2-u1-l1-w2', lessonId: 'a2-u1-l1', english: 'to wake up', french: 'se réveiller', pronunciation: 'tou ouèik ap' },
      { id: 'a2-u1-l1-w3', lessonId: 'a2-u1-l1', english: 'to have breakfast', french: 'prendre le petit-déjeuner', pronunciation: 'tou hav BREK-fest' },
      { id: 'a2-u1-l1-w4', lessonId: 'a2-u1-l1', english: 'to go to work', french: 'aller au travail', pronunciation: 'tou gou tou WORK' },
      { id: 'a2-u1-l1-w5', lessonId: 'a2-u1-l1', english: 'always', french: 'toujours', pronunciation: 'OL-ouèiz' },
      { id: 'a2-u1-l1-w6', lessonId: 'a2-u1-l1', english: 'never', french: 'jamais', pronunciation: 'NE-ve' },
    ],
    dialogues: [
      { id: 'a2-u1-l1-d1', lessonId: 'a2-u1-l1', speaker: 'Anna', english: 'I usually wake up at seven and have breakfast at half past seven.', french: 'Je me réveille d’habitude à sept heures et je petit-déjeune à sept heures et demie.', sortOrder: 1 },
      { id: 'a2-u1-l1-d2', lessonId: 'a2-u1-l1', speaker: 'Tom', english: 'And then?', french: 'Et ensuite ?', sortOrder: 2 },
      { id: 'a2-u1-l1-d3', lessonId: 'a2-u1-l1', speaker: 'Anna', english: 'Then I go to work. I never take the bus, I always walk.', french: 'Ensuite je vais au travail. Je ne prends jamais le bus, je marche toujours.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a2-u1-l1-e1', lessonId: 'a2-u1-l1', type: 'match', prompt: 'Associez les expressions de routine.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'to wake up', french: 'se réveiller' },
          { english: 'to have breakfast', french: 'prendre le petit-déjeuner' },
          { english: 'always', french: 'toujours' },
          { english: 'never', french: 'jamais' },
        ] },
      },
      {
        id: 'a2-u1-l1-e2', lessonId: 'a2-u1-l1', type: 'fill', prompt: 'Complétez : « She ____ (wake up) at seven. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'She ___ at seven.', answer: 'wakes up' },
        explanation: 'À la troisième personne du singulier, on ajoute un « -s » : « she wakes up ».',
      },
      {
        id: 'a2-u1-l1-e3', lessonId: 'a2-u1-l1', type: 'order', prompt: 'Remettez les mots dans l’ordre.', sortOrder: 3,
        payload: { type: 'order', words: ['I', 'usually', 'go', 'to work', 'at nine'], answer: 'I usually go to work at nine' },
      },
      {
        id: 'a2-u1-l1-e4', lessonId: 'a2-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Je prends toujours mon petit-déjeuner à sept heures. »', sortOrder: 4,
        payload: { type: 'write', sentence: 'Je prends toujours mon petit-déjeuner à sept heures.', answer: 'I always have breakfast at seven' },
        explanation: '« Always » se place avant le verbe : « I always have… ».',
      },
    ],
  },
  {
    id: 'a2-u1-l2',
    unitId: 'a2-u1',
    title: 'Last weekend',
    objective: 'Raconter son week-end au passé simple (past simple).',
    summary: 'Vous savez raconter ce que vous avez fait le week-end dernier.',
    sortOrder: 2,
    words: [
      { id: 'a2-u1-l2-w1', lessonId: 'a2-u1-l2', english: 'yesterday', french: 'hier', pronunciation: 'YES-te-deï' },
      { id: 'a2-u1-l2-w2', lessonId: 'a2-u1-l2', english: 'last weekend', french: 'le week-end dernier', pronunciation: 'last ouik-end' },
      { id: 'a2-u1-l2-w3', lessonId: 'a2-u1-l2', english: 'to go / went', french: 'aller / allai', pronunciation: 'tou gou / ouent' },
      { id: 'a2-u1-l2-w4', lessonId: 'a2-u1-l2', english: 'to see / saw', french: 'voir / vis', pronunciation: 'tou sii / so' },
      { id: 'a2-u1-l2-w5', lessonId: 'a2-u1-l2', english: 'to buy / bought', french: 'acheter / achetai', pronunciation: 'tou baï / bot' },
    ],
    dialogues: [
      { id: 'a2-u1-l2-d1', lessonId: 'a2-u1-l2', speaker: 'Tom', english: 'What did you do last weekend?', french: 'Qu’as-tu fait le week-end dernier ?', sortOrder: 1 },
      { id: 'a2-u1-l2-d2', lessonId: 'a2-u1-l2', speaker: 'Anna', english: 'I went to the cinema and saw a great film.', french: 'Je suis allée au cinéma et j’ai vu un très bon film.', sortOrder: 2 },
      { id: 'a2-u1-l2-d3', lessonId: 'a2-u1-l2', speaker: 'Tom', english: 'Lucky you! I just stayed at home.', french: 'Tu as de la chance ! Je suis juste resté à la maison.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a2-u1-l2-e1', lessonId: 'a2-u1-l2', type: 'match', prompt: 'Associez les verbes irréguliers.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'go / went', french: 'aller / allai' },
          { english: 'see / saw', french: 'voir / vis' },
          { english: 'buy / bought', french: 'acheter / achetai' },
        ] },
      },
      {
        id: 'a2-u1-l2-e2', lessonId: 'a2-u1-l2', type: 'fill', prompt: 'Complétez : « Yesterday I ____ to the park. » (go)', sortOrder: 2,
        payload: { type: 'fill', sentence: 'Yesterday I ___ to the park.', answer: 'went' },
        explanation: '« Yesterday » appelle le past simple : « went ».',
      },
      {
        id: 'a2-u1-l2-e3', lessonId: 'a2-u1-l2', type: 'choice', prompt: '« I ____ a book yesterday. » (buy)', sortOrder: 3,
        payload: { type: 'choice', sentence: 'I ___ a book yesterday.', choices: ['buy', 'bought', 'buys'], answer: 'bought' },
      },
      {
        id: 'a2-u1-l2-e4', lessonId: 'a2-u1-l2', type: 'translate', prompt: 'Écrivez en anglais : « Hier, j’ai vu Anna. »', sortOrder: 4,
        payload: { type: 'write', sentence: 'Hier, j’ai vu Anna.', answer: 'Yesterday I saw Anna' },
      },
    ],
  },
  {
    id: 'a2-u1-l3',
    unitId: 'a2-u1',
    title: 'Shopping',
    objective: 'Faire des achats et demander une taille ou un prix.',
    summary: 'Vous savez demander un prix, une taille et payer.',
    sortOrder: 3,
    words: [
      { id: 'a2-u1-l3-w1', lessonId: 'a2-u1-l3', english: 'size', french: 'taille', pronunciation: 'saïz' },
      { id: 'a2-u1-l3-w2', lessonId: 'a2-u1-l3', english: 'to try on', french: 'essayer (vêtement)', pronunciation: 'tou traï on' },
      { id: 'a2-u1-l3-w3', lessonId: 'a2-u1-l3', english: 'too expensive', french: 'trop cher', pronunciation: 'tou ik-SPEN-siv' },
      { id: 'a2-u1-l3-w4', lessonId: 'a2-u1-l3', english: 'the bill', french: 'l’addition', pronunciation: 'dhe bil' },
      { id: 'a2-u1-l3-w5', lessonId: 'a2-u1-l3', english: 'to pay', french: 'payer', pronunciation: 'tou péï' },
    ],
    dialogues: [
      { id: 'a2-u1-l3-d1', lessonId: 'a2-u1-l3', speaker: 'Anna', english: 'Can I try on this jumper, please?', french: 'Puis-je essayer ce pull, s’il vous plaît ?', sortOrder: 1 },
      { id: 'a2-u1-l3-d2', lessonId: 'a2-u1-l3', speaker: 'Shop assistant', english: 'Of course. What size are you?', french: 'Bien sûr. Vous faites quelle taille ?', sortOrder: 2 },
      { id: 'a2-u1-l3-d3', lessonId: 'a2-u1-l3', speaker: 'Anna', english: 'Medium. How much is it?', french: 'Taille moyenne. Combien coûte-t-il ?', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a2-u1-l3-e1', lessonId: 'a2-u1-l3', type: 'match', prompt: 'Associez les mots des achats.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'size', french: 'taille' },
          { english: 'to try on', french: 'essayer' },
          { english: 'too expensive', french: 'trop cher' },
          { english: 'to pay', french: 'payer' },
        ] },
      },
      {
        id: 'a2-u1-l3-e2', lessonId: 'a2-u1-l3', type: 'fill', prompt: 'Complétez : « How ____ is this shirt? »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'How ___ is this shirt?', answer: 'much' },
      },
      {
        id: 'a2-u1-l3-e3', lessonId: 'a2-u1-l3', type: 'translate', prompt: 'Écrivez en anglais : « C’est trop cher. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'C’est trop cher.', answer: 'It is too expensive', alternatives: ['it’s too expensive'] },
      },
    ],
  },
  // ---------------- A2 · Unit 2 ----------------
  {
    id: 'a2-u2-l1',
    unitId: 'a2-u2',
    title: 'Taking the train',
    objective: 'Acheter un billet et comprendre les annonces simples.',
    summary: 'Vous savez acheter un billet et demander l’heure du prochain train.',
    sortOrder: 1,
    words: [
      { id: 'a2-u2-l1-w1', lessonId: 'a2-u2-l1', english: 'a ticket', french: 'un billet', pronunciation: 'o TI-kit' },
      { id: 'a2-u2-l1-w2', lessonId: 'a2-u2-l1', english: 'single / return', french: 'aller simple / aller-retour', pronunciation: 'SING-geul / ri-TERN' },
      { id: 'a2-u2-l1-w3', lessonId: 'a2-u2-l1', english: 'platform', french: 'quai', pronunciation: 'PLAT-form' },
      { id: 'a2-u2-l1-w4', lessonId: 'a2-u2-l1', english: 'next train', french: 'prochain train', pronunciation: 'nekst tréïn' },
      { id: 'a2-u2-l1-w5', lessonId: 'a2-u2-l1', english: 'delayed', french: 'retardé', pronunciation: 'di-LÉÏD' },
    ],
    dialogues: [
      { id: 'a2-u2-l1-d1', lessonId: 'a2-u2-l1', speaker: 'Anna', english: 'A return ticket to Manchester, please.', french: 'Un aller-retour pour Manchester, s’il vous plaît.', sortOrder: 1 },
      { id: 'a2-u2-l1-d2', lessonId: 'a2-u2-l1', speaker: 'Clerk', english: 'That is £24. The next train leaves from platform two.', french: 'Cela fait 24 £. Le prochain train part du quai deux.', sortOrder: 2 },
      { id: 'a2-u2-l1-d3', lessonId: 'a2-u2-l1', speaker: 'Anna', english: 'Thank you. Is it on time?', french: 'Merci. Est-il à l’heure ?', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a2-u2-l1-e1', lessonId: 'a2-u2-l1', type: 'match', prompt: 'Associez les mots du voyage.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'a ticket', french: 'un billet' },
          { english: 'platform', french: 'quai' },
          { english: 'delayed', french: 'retardé' },
          { english: 'return', french: 'aller-retour' },
        ] },
      },
      {
        id: 'a2-u2-l1-e2', lessonId: 'a2-u2-l1', type: 'fill', prompt: 'Complétez : « A ____ ticket to York, please. » (aller simple)', sortOrder: 2,
        payload: { type: 'fill', sentence: 'A ___ ticket to York, please.', answer: 'single' },
      },
      {
        id: 'a2-u2-l1-e3', lessonId: 'a2-u2-l1', type: 'translate', prompt: 'Écrivez en anglais : « Où est le quai deux ? »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Où est le quai deux ?', answer: 'Where is platform two' },
      },
    ],
  },
  {
    id: 'a2-u2-l2',
    unitId: 'a2-u2',
    title: 'Plans for the holidays',
    objective: 'Parler de ses projets avec « going to ».',
    summary: 'Vous savez exprimer un projet futur avec « going to ».',
    sortOrder: 2,
    words: [
      { id: 'a2-u2-l2-w1', lessonId: 'a2-u2-l2', english: 'going to', french: 'aller (futur proche)', pronunciation: 'GOU-ing tou' },
      { id: 'a2-u2-l2-w2', lessonId: 'a2-u2-l2', english: 'to travel', french: 'voyager', pronunciation: 'tou TRA-veul' },
      { id: 'a2-u2-l2-w3', lessonId: 'a2-u2-l2', english: 'to book', french: 'réserver', pronunciation: 'tou bouk' },
      { id: 'a2-u2-l2-w4', lessonId: 'a2-u2-l2', english: 'a room', french: 'une chambre', pronunciation: 'o roum' },
      { id: 'a2-u2-l2-w5', lessonId: 'a2-u2-l2', english: 'a flight', french: 'un vol', pronunciation: 'o flaït' },
    ],
    dialogues: [
      { id: 'a2-u2-l2-d1', lessonId: 'a2-u2-l2', speaker: 'Anna', english: 'I am going to travel to Scotland this summer.', french: 'Je vais voyager en Écosse cet été.', sortOrder: 1 },
      { id: 'a2-u2-l2-d2', lessonId: 'a2-u2-l2', speaker: 'Tom', english: 'Great! Have you booked a room?', french: 'Super ! As-tu réservé une chambre ?', sortOrder: 2 },
      { id: 'a2-u2-l2-d3', lessonId: 'a2-u2-l2', speaker: 'Anna', english: 'Not yet, but I am going to book a flight tonight.', french: 'Pas encore, mais je vais réserver un vol ce soir.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'a2-u2-l2-e1', lessonId: 'a2-u2-l2', type: 'match', prompt: 'Associez les mots du voyage.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'to book', french: 'réserver' },
          { english: 'a room', french: 'une chambre' },
          { english: 'a flight', french: 'un vol' },
          { english: 'to travel', french: 'voyager' },
        ] },
      },
      {
        id: 'a2-u2-l2-e2', lessonId: 'a2-u2-l2', type: 'fill', prompt: 'Complétez : « I am ____ to visit Wales. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'I am ___ to visit Wales.', answer: 'going' },
      },
      {
        id: 'a2-u2-l2-e3', lessonId: 'a2-u2-l2', type: 'translate', prompt: 'Écrivez en anglais : « Je vais réserver un vol. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Je vais réserver un vol.', answer: 'I am going to book a flight' },
      },
    ],
  },
  // ---------------- B1 ----------------
  {
    id: 'b1-u1-l1',
    unitId: 'b1-u1',
    title: 'Telling a story',
    objective: 'Raconter un événement passé en utilisant les bons connecteurs.',
    summary: 'Vous savez structurer un récit au passé avec des connecteurs.',
    note: '« While » introduit une action longue ; « when » peut introduire une action courte.',
    sortOrder: 1,
    words: [
      { id: 'b1-u1-l1-w1', lessonId: 'b1-u1-l1', english: 'meanwhile', french: 'pendant ce temps', pronunciation: 'MII-nouaïl' },
      { id: 'b1-u1-l1-w2', lessonId: 'b1-u1-l1', english: 'suddenly', french: 'soudain', pronunciation: 'SO-den-li' },
      { id: 'b1-u1-l1-w3', lessonId: 'b1-u1-l1', english: 'to realise', french: 'se rendre compte', pronunciation: 'tou RII-a-laïz' },
      { id: 'b1-u1-l1-w4', lessonId: 'b1-u1-l1', english: 'by the time', french: 'au moment où', pronunciation: 'baï dhe taïm' },
    ],
    dialogues: [
      { id: 'b1-u1-l1-d1', lessonId: 'b1-u1-l1', speaker: 'Anna', english: 'While I was waiting for the bus, I realised I had left my phone at home.', french: 'Pendant que j’attendais le bus, je me suis rendu compte que j’avais oublié mon téléphone.', sortOrder: 1 },
      { id: 'b1-u1-l1-d2', lessonId: 'b1-u1-l1', speaker: 'Tom', english: 'Oh no! What did you do?', french: 'Oh non ! Qu’as-tu fait ?', sortOrder: 2 },
      { id: 'b1-u1-l1-d3', lessonId: 'b1-u1-l1', speaker: 'Anna', english: 'Suddenly, a friend passed by and lent me hers.', french: 'Soudain, une amie est passée et m’a prêté le sien.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'b1-u1-l1-e1', lessonId: 'b1-u1-l1', type: 'match', prompt: 'Associez les connecteurs du récit.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'meanwhile', french: 'pendant ce temps' },
          { english: 'suddenly', french: 'soudain' },
          { english: 'to realise', french: 'se rendre compte' },
          { english: 'by the time', french: 'au moment où' },
        ] },
      },
      {
        id: 'b1-u1-l1-e2', lessonId: 'b1-u1-l1', type: 'fill', prompt: 'Complétez : « ____ I was reading, the phone rang. »', sortOrder: 2,
        payload: { type: 'fill', sentence: '___ I was reading, the phone rang.', answer: 'while' },
      },
      {
        id: 'b1-u1-l1-e3', lessonId: 'b1-u1-l1', type: 'choice', prompt: '« She was so tired that she ____ asleep immediately. »', sortOrder: 3,
        payload: { type: 'choice', sentence: 'She was so tired that she ___ asleep immediately.', choices: ['felt', 'fell', 'fall'], answer: 'fell' },
      },
      {
        id: 'b1-u1-l1-e4', lessonId: 'b1-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Soudain, j’ai réalisé mon erreur. »', sortOrder: 4,
        payload: { type: 'write', sentence: 'Soudain, j’ai réalisé mon erreur.', answer: 'Suddenly I realised my mistake' },
      },
    ],
  },
  {
    id: 'b1-u1-l2',
    unitId: 'b1-u1',
    title: 'Giving an opinion',
    objective: 'Donner son avis et exprimer un désaccord poli.',
    summary: 'Vous savez donner votre avis et nuancer un désaccord.',
    sortOrder: 2,
    words: [
      { id: 'b1-u1-l2-w1', lessonId: 'b1-u1-l2', english: 'in my opinion', french: 'à mon avis', pronunciation: 'in maï o-PIN-yeun' },
      { id: 'b1-u1-l2-w2', lessonId: 'b1-u1-l2', english: 'I agree', french: 'je suis d’accord', pronunciation: 'aï a-GRII' },
      { id: 'b1-u1-l2-w3', lessonId: 'b1-u1-l2', english: 'I see your point, but', french: 'je vois votre idée, mais', pronunciation: 'aï sii yo point bat' },
      { id: 'b1-u1-l2-w4', lessonId: 'b1-u1-l2', english: 'on the other hand', french: 'en revanche', pronunciation: 'on di AH-dhe hand' },
    ],
    dialogues: [
      { id: 'b1-u1-l2-d1', lessonId: 'b1-u1-l2', speaker: 'Tom', english: 'In my opinion, remote work saves a lot of time.', french: 'À mon avis, le télétravail fait gagner beaucoup de temps.', sortOrder: 1 },
      { id: 'b1-u1-l2-d2', lessonId: 'b1-u1-l2', speaker: 'Anna', english: 'I see your point, but you can feel isolated.', french: 'Je comprends votre idée, mais on peut se sentir isolé.', sortOrder: 2 },
      { id: 'b1-u1-l2-d3', lessonId: 'b1-u1-l2', speaker: 'Tom', english: 'Fair enough. On the other hand, you save the commute!', french: 'C’est vrai. En revanche, vous économisez le trajet !', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'b1-u1-l2-e1', lessonId: 'b1-u1-l2', type: 'match', prompt: 'Associez les expressions d’opinion.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'in my opinion', french: 'à mon avis' },
          { english: 'I agree', french: 'je suis d’accord' },
          { english: 'on the other hand', french: 'en revanche' },
        ] },
      },
      {
        id: 'b1-u1-l2-e2', lessonId: 'b1-u1-l2', type: 'fill', prompt: 'Complétez : « ____ the other hand, it costs more. »', sortOrder: 2,
        payload: { type: 'fill', sentence: '___ the other hand, it costs more.', answer: 'on' },
      },
      {
        id: 'b1-u1-l2-e3', lessonId: 'b1-u1-l2', type: 'translate', prompt: 'Écrivez en anglais : « À mon avis, tu as raison. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'À mon avis, tu as raison.', answer: 'In my opinion you are right' },
      },
    ],
  },
  {
    id: 'b1-u2-l1',
    unitId: 'b1-u2',
    title: 'A problem at the hotel',
    objective: 'Se plaindre poliment et obtenir une solution.',
    summary: 'Vous savez signaler un problème et demander une solution.',
    sortOrder: 1,
    words: [
      { id: 'b1-u2-l1-w1', lessonId: 'b1-u2-l1', english: 'there seems to be a problem', french: 'il semble y avoir un problème', pronunciation: 'dheeu siiimz tou bii PRO-blème' },
      { id: 'b1-u2-l1-w2', lessonId: 'b1-u2-l1', english: 'to sort out', french: 'régler', pronunciation: 'tou sort aut' },
      { id: 'b1-u2-l1-w3', lessonId: 'b1-u2-l1', english: 'a refund', french: 'un remboursement', pronunciation: 'o ri-FOND' },
      { id: 'b1-u2-l1-w4', lessonId: 'b1-u2-l1', english: 'fully booked', french: 'complet', pronunciation: 'FOU-li boukt' },
    ],
    dialogues: [
      { id: 'b1-u2-l1-d1', lessonId: 'b1-u2-l1', speaker: 'Anna', english: 'Good evening, there seems to be a problem with my booking.', french: 'Bonsoir, il semble y avoir un problème avec ma réservation.', sortOrder: 1 },
      { id: 'b1-u2-l1-d2', lessonId: 'b1-u2-l1', speaker: 'Receptionist', english: 'I am terribly sorry. The hotel is fully booked tonight.', french: 'Je suis vraiment désolé. L’hôtel est complet ce soir.', sortOrder: 2 },
      { id: 'b1-u2-l1-d3', lessonId: 'b1-u2-l1', speaker: 'Anna', english: 'I would appreciate it if you could sort it out.', french: 'J’apprécierais que vous puissiez régler cela.', sortOrder: 3 },
    ],
    exercises: [
      {
        id: 'b1-u2-l1-e1', lessonId: 'b1-u2-l1', type: 'match', prompt: 'Associez les expressions de la plainte.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'a refund', french: 'un remboursement' },
          { english: 'fully booked', french: 'complet' },
          { english: 'to sort out', french: 'régler' },
        ] },
      },
      {
        id: 'b1-u2-l1-e2', lessonId: 'b1-u2-l1', type: 'fill', prompt: 'Complétez : « The hotel is fully ____ tonight. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'The hotel is fully ___ tonight.', answer: 'booked' },
      },
      {
        id: 'b1-u2-l1-e3', lessonId: 'b1-u2-l1', type: 'translate', prompt: 'Écrivez en anglais : « Je voudrais un remboursement. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Je voudrais un remboursement.', answer: 'I would like a refund' },
      },
    ],
  },
  // ---------------- B2 ----------------
  {
    id: 'b2-u1-l1',
    unitId: 'b2-u1',
    title: 'Debating an issue',
    objective: 'Construire un argument nuancé et nuancer ses propos.',
    summary: 'Vous savez construire un argumentaire équilibré.',
    sortOrder: 1,
    words: [
      { id: 'b2-u1-l1-w1', lessonId: 'b2-u1-l1', english: 'to some extent', french: 'dans une certaine mesure', pronunciation: 'tou sam ik-STENT' },
      { id: 'b2-u1-l1-w2', lessonId: 'b2-u1-l1', english: 'nevertheless', french: 'néanmoins', pronunciation: 'ne-ve-dhe-LES' },
      { id: 'b2-u1-l1-w3', lessonId: 'b2-u1-l1', english: 'to raise concerns', french: 'soulever des inquiétudes', pronunciation: 'tou réïz ken-SERNZ' },
      { id: 'b2-u1-l1-w4', lessonId: 'b2-u1-l1', english: 'a trade-off', french: 'un compromis', pronunciation: 'o TRÉÏD-of' },
    ],
    dialogues: [
      { id: 'b2-u1-l1-d1', lessonId: 'b2-u1-l1', speaker: 'Anna', english: 'To some extent, I agree with the proposal, although it raises concerns.', french: 'Dans une certaine mesure, je suis d’accord avec la proposition, bien qu’elle soulève des inquiétudes.', sortOrder: 1 },
      { id: 'b2-u1-l1-d2', lessonId: 'b2-u1-l1', speaker: 'Tom', english: 'Nevertheless, the trade-off might be worth it.', french: 'Néanmoins, le compromis peut en valoir la peine.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'b2-u1-l1-e1', lessonId: 'b2-u1-l1', type: 'match', prompt: 'Associez les nuances.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'nevertheless', french: 'néanmoins' },
          { english: 'to some extent', french: 'dans une certaine mesure' },
          { english: 'a trade-off', french: 'un compromis' },
        ] },
      },
      {
        id: 'b2-u1-l1-e2', lessonId: 'b2-u1-l1', type: 'fill', prompt: 'Complétez : « ____, I still think we should try. » (néanmoins)', sortOrder: 2,
        payload: { type: 'fill', sentence: '___, I still think we should try.', answer: 'nevertheless' },
      },
      {
        id: 'b2-u1-l1-e3', lessonId: 'b2-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Cette mesure soulève des inquiétudes. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Cette mesure soulève des inquiétudes.', answer: 'This measure raises concerns' },
      },
    ],
  },
  {
    id: 'b2-u2-l1',
    unitId: 'b2-u2',
    title: 'In a meeting',
    objective: 'Participer à une réunion professionnelle.',
    summary: 'Vous savez intervenir, reformuler et conclure en réunion.',
    sortOrder: 1,
    words: [
      { id: 'b2-u2-l1-w1', lessonId: 'b2-u2-l1', english: 'to wrap up', french: 'conclure', pronunciation: 'tou rap ap' },
      { id: 'b2-u2-l1-w2', lessonId: 'b2-u2-l1', english: 'to follow up', french: 'faire le suivi', pronunciation: 'tou FO-lou ap' },
      { id: 'b2-u2-l1-w3', lessonId: 'b2-u2-l1', english: 'a deadline', french: 'une échéance', pronunciation: 'o DED-laïn' },
      { id: 'b2-u2-l1-w4', lessonId: 'b2-u2-l1', english: 'to brief', french: 'informer brièvement', pronunciation: 'tou briif' },
    ],
    dialogues: [
      { id: 'b2-u2-l1-d1', lessonId: 'b2-u2-l1', speaker: 'Manager', english: 'Let us wrap up: the deadline is Friday and Tom will follow up.', french: 'Concluons : l’échéance est vendredi et Tom fera le suivi.', sortOrder: 1 },
      { id: 'b2-u2-l1-d2', lessonId: 'b2-u2-l1', speaker: 'Anna', english: 'Could you brief the team before Friday?', french: 'Pourriez-vous informer l’équipe avant vendredi ?', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'b2-u2-l1-e1', lessonId: 'b2-u2-l1', type: 'match', prompt: 'Associez le vocabulaire de réunion.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'to wrap up', french: 'conclure' },
          { english: 'a deadline', french: 'une échéance' },
          { english: 'to follow up', french: 'faire le suivi' },
        ] },
      },
      {
        id: 'b2-u2-l1-e2', lessonId: 'b2-u2-l1', type: 'fill', prompt: 'Complétez : « We must meet the ____. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'We must meet the ___.', answer: 'deadline' },
      },
      {
        id: 'b2-u2-l1-e3', lessonId: 'b2-u2-l1', type: 'translate', prompt: 'Écrivez en anglais : « Je fais le suivi demain. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Je fais le suivi demain.', answer: 'I will follow up tomorrow' },
      },
    ],
  },
  // ---------------- C1 ----------------
  {
    id: 'c1-u1-l1',
    unitId: 'c1-u1',
    title: 'Structuring a talk',
    objective: 'Structurer un exposé avec précision.',
    summary: 'Vous savez organiser un discours clair et précis.',
    sortOrder: 1,
    words: [
      { id: 'c1-u1-l1-w1', lessonId: 'c1-u1-l1', english: 'to outline', french: 'esquisser, présenter le plan', pronunciation: 'tout AUT-laïn' },
      { id: 'c1-u1-l1-w2', lessonId: 'c1-u1-l1', english: 'pivotal', french: 'central, décisif', pronunciation: 'PI-ve-tal' },
      { id: 'c1-u1-l1-w3', lessonId: 'c1-u1-l1', english: 'to dwell on', french: 's’appesantir sur', pronunciation: 'tou doel on' },
      { id: 'c1-u1-l1-w4', lessonId: 'c1-u1-l1', english: 'in a nutshell', french: 'en un mot', pronunciation: 'in o NAT-chel' },
    ],
    dialogues: [
      { id: 'c1-u1-l1-d1', lessonId: 'c1-u1-l1', speaker: 'Anna', english: 'I shall outline three arguments, dwelling only on the pivotal one.', french: 'Je vais présenter trois arguments, en m’appesantissant seulement sur le plus décisif.', sortOrder: 1 },
      { id: 'c1-u1-l1-d2', lessonId: 'c1-u1-l1', speaker: 'Tom', english: 'In a nutshell, it is a question of priorities.', french: 'En un mot, c’est une question de priorités.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'c1-u1-l1-e1', lessonId: 'c1-u1-l1', type: 'match', prompt: 'Associez le vocabulaire de l’exposé.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'to outline', french: 'présenter le plan' },
          { english: 'pivotal', french: 'central' },
          { english: 'in a nutshell', french: 'en un mot' },
        ] },
      },
      {
        id: 'c1-u1-l1-e2', lessonId: 'c1-u1-l1', type: 'fill', prompt: 'Complétez : « In a ____, the answer is no. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'In a ___, the answer is no.', answer: 'nutshell' },
      },
      {
        id: 'c1-u1-l1-e3', lessonId: 'c1-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Ce point est décisif. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Ce point est décisif.', answer: 'This point is pivotal' },
      },
    ],
  },
  // ---------------- C2 ----------------
  {
    id: 'c2-u1-l1',
    unitId: 'c2-u1',
    title: 'Reading between the lines',
    objective: 'Comprendre l’implicite et le sous-entendu.',
    summary: 'Vous savez repérer l’implicite dans un échange.',
    sortOrder: 1,
    words: [
      { id: 'c2-u1-l1-w1', lessonId: 'c2-u1-l1', english: 'to read between the lines', french: 'lire entre les lignes', pronunciation: 'tou riid bi-touin dhe LAÏNZ' },
      { id: 'c2-u1-l1-w2', lessonId: 'c2-u1-l1', english: 'subtext', french: 'sous-texte', pronunciation: 'SO-tekst' },
      { id: 'c2-u1-l1-w3', lessonId: 'c2-u1-l1', english: 'to imply', french: 'sous-entendre', pronunciation: 'tou im-PLAÏ' },
      { id: 'c2-u1-l1-w4', lessonId: 'c2-u1-l1', english: 'tellingly', french: 'de façon révélatrice', pronunciation: 'TEL-ing-li' },
    ],
    dialogues: [
      { id: 'c2-u1-l1-d1', lessonId: 'c2-u1-l1', speaker: 'Anna', english: 'When she said the plan was “interesting”, she implied it was flawed.', french: 'Quand elle a dit que le plan était « intéressant », elle sous-entendait qu’il était imparfait.', sortOrder: 1 },
      { id: 'c2-u1-l1-d2', lessonId: 'c2-u1-l1', speaker: 'Tom', english: 'Tellingly, nobody objected.', french: 'Fait révélateur : personne ne s’y est opposé.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'c2-u1-l1-e1', lessonId: 'c2-u1-l1', type: 'match', prompt: 'Associez le vocabulaire de l’implicite.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'subtext', french: 'sous-texte' },
          { english: 'to imply', french: 'sous-entendre' },
          { english: 'tellingly', french: 'de façon révélatrice' },
        ] },
      },
      {
        id: 'c2-u1-l1-e2', lessonId: 'c2-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Que veux-tu sous-entendre ? »', sortOrder: 2,
        payload: { type: 'write', sentence: 'Que veux-tu sous-entendre ?', answer: 'What do you imply', alternatives: ['what are you implying'] },
      },
    ],
  },
  // ---------------- Expert ----------------
  {
    id: 'expert-u1-l1',
    unitId: 'expert-u1',
    title: 'Legal and commercial registers',
    objective: 'Manier les registres spécialisés avec justesse culturelle.',
    summary: 'Vous maîtrisez les registres juridique et commercial.',
    note: 'Le niveau Expert est une catégorie propre à VoxAnglia, au-delà du CECRL.',
    sortOrder: 1,
    words: [
      { id: 'expert-u1-l1-w1', lessonId: 'expert-u1-l1', english: 'hereinafter', french: 'ci-après', pronunciation: 'hii-ri-NAF-te' },
      { id: 'expert-u1-l1-w2', lessonId: 'expert-u1-l1', english: 'to stipulate', french: 'stipuler', pronunciation: 'tou STIP-you-léït' },
      { id: 'expert-u1-l1-w3', lessonId: 'expert-u1-l1', english: 'leverage', french: 'effet de levier', pronunciation: 'LE-ve-ridj' },
      { id: 'expert-u1-l1-w4', lessonId: 'expert-u1-l1', english: 'due diligence', french: 'vérification préalable', pronunciation: 'diou DI-li-djence' },
    ],
    dialogues: [
      { id: 'expert-u1-l1-d1', lessonId: 'expert-u1-l1', speaker: 'Solicitor', english: 'The clause hereinafter stipulates the terms of due diligence.', french: 'La clause ci-après stipule les conditions de la vérification préalable.', sortOrder: 1 },
      { id: 'expert-u1-l1-d2', lessonId: 'expert-u1-l1', speaker: 'Anna', english: 'We have enough leverage to negotiate it.', french: 'Nous avons assez d’effet de levier pour la négocier.', sortOrder: 2 },
    ],
    exercises: [
      {
        id: 'expert-u1-l1-e1', lessonId: 'expert-u1-l1', type: 'match', prompt: 'Associez le vocabulaire spécialisé.', sortOrder: 1,
        payload: { type: 'match', pairs: [
          { english: 'hereinafter', french: 'ci-après' },
          { english: 'to stipulate', french: 'stipuler' },
          { english: 'due diligence', french: 'vérification préalable' },
        ] },
      },
      {
        id: 'expert-u1-l1-e2', lessonId: 'expert-u1-l1', type: 'fill', prompt: 'Complétez : « The contract ____ that notice be given in writing. »', sortOrder: 2,
        payload: { type: 'fill', sentence: 'The contract ___ that notice be given in writing.', answer: 'stipulates' },
      },
      {
        id: 'expert-u1-l1-e3', lessonId: 'expert-u1-l1', type: 'translate', prompt: 'Écrivez en anglais : « Nous avons un effet de levier. »', sortOrder: 3,
        payload: { type: 'write', sentence: 'Nous avons un effet de levier.', answer: 'We have leverage' },
      },
    ],
  },
];

export const DICTATION_SENTENCES: DictationSentence[] = [
  { id: 'dic-a1-1', levelId: 'a1', sentence: 'My name is Anna.', hint: 'Présentation simple.' },
  { id: 'dic-a1-2', levelId: 'a1', sentence: 'I have one brother and one sister.', hint: 'La famille.' },
  { id: 'dic-a1-3', levelId: 'a1', sentence: 'It is half past seven.', hint: 'L’heure.' },
  { id: 'dic-a1-4', levelId: 'a1', sentence: 'Can I have a coffee, please?', hint: 'Une commande polie.' },
  { id: 'dic-a1-5', levelId: 'a1', sentence: 'See you tomorrow!', hint: 'Un rendez-vous.' },
  { id: 'dic-a2-1', levelId: 'a2', sentence: 'I usually have breakfast at half past seven.', hint: 'Une habitude.' },
  { id: 'dic-a2-2', levelId: 'a2', sentence: 'Yesterday I went to the cinema with my sister.', hint: 'Le week-end dernier.' },
  { id: 'dic-a2-3', levelId: 'a2', sentence: 'How much is this jumper, please?', hint: 'Un achat.' },
  { id: 'dic-a2-4', levelId: 'a2', sentence: 'The next train leaves from platform two.', hint: 'La gare.' },
  { id: 'dic-a2-5', levelId: 'a2', sentence: 'I am going to book a flight tonight.', hint: 'Un projet.' },
  { id: 'dic-b1-1', levelId: 'b1', sentence: 'While I was waiting for the bus, I realised my mistake.', hint: 'Un récit au passé.' },
  { id: 'dic-b1-2', levelId: 'b1', sentence: 'In my opinion, remote work saves a lot of time.', hint: 'Une opinion.' },
  { id: 'dic-b1-3', levelId: 'b1', sentence: 'On the other hand, the hotel was fully booked.', hint: 'Un désagrément de voyage.' },
  { id: 'dic-b1-4', levelId: 'b1', sentence: 'I would appreciate it if you could sort it out.', hint: 'Une plainte polie.' },
  { id: 'dic-b2-1', levelId: 'b2', sentence: 'Nevertheless, the trade-off might be worth considering.', hint: 'Un débat.' },
  { id: 'dic-b2-2', levelId: 'b2', sentence: 'The proposal raises concerns among senior staff.', hint: 'Une réunion.' },
  { id: 'dic-b2-3', levelId: 'b2', sentence: 'We must meet the deadline set by the client.', hint: 'Une échéance.' },
  { id: 'dic-c1-1', levelId: 'c1', sentence: 'I shall outline three arguments, dwelling on the pivotal one.', hint: 'Un exposé.' },
  { id: 'dic-c1-2', levelId: 'c1', sentence: 'In a nutshell, the findings call for a reassessment.', hint: 'Une conclusion.' },
  { id: 'dic-c2-1', levelId: 'c2', sentence: 'Tellingly, her remarks implied more than they stated.', hint: 'L’implicite.' },
  { id: 'dic-c2-2', levelId: 'c2', sentence: 'Reading between the lines, the subtext was unmistakable.', hint: 'Le sous-texte.' },
  { id: 'dic-expert-1', levelId: 'expert', sentence: 'The clause hereinafter stipulates the terms of due diligence.', hint: 'Le langage juridique.' },
  { id: 'dic-expert-2', levelId: 'expert', sentence: 'We have sufficient leverage to renegotiate the stipulation.', hint: 'Le langage commercial.' },
];

export const SONGS: Song[] = [
  { id: 'song-a1-1', levelId: 'a1', title: 'Wonderful World (version lente)', artist: 'Traditionnel', goal: 'Reconnaître les couleurs et les mots simples de la nature.' },
  { id: 'song-a1-2', levelId: 'a1', title: 'London Bridge', artist: 'Comptine britannique', goal: 'Mémoriser des phrases courtes et répéter le rythme.' },
  { id: 'song-a2-1', levelId: 'a2', title: 'Yesterday', artist: 'The Beatles', goal: 'Pratiquer le passé simple et les contractions courantes.' },
  { id: 'song-b1-1', levelId: 'b1', title: 'Fix You', artist: 'Coldplay', goal: 'Travailler les liaisons vocales et les sentiments.' },
  { id: 'song-b2-1', levelId: 'b2', title: 'Someone Like You', artist: 'Adele', goal: 'Nuances émotionnelles et structures complexes.' },
  { id: 'song-c1-1', levelId: 'c1', title: 'Bohemian Rhapsody', artist: 'Queen', goal: 'Registres variés, rythmes rapides et vocabulaire riche.' },
  { id: 'song-c2-1', levelId: 'c2', title: 'Hallelujah', artist: 'Leonard Cohen', goal: 'Implicite, métaphores et prononciation soutenue.' },
];
