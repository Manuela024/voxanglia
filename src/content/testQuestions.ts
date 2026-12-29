import type { LevelId } from '@/lib/types';

export interface TestQuestion {
  id: string;
  level: LevelId;
  question: string;
  choices: string[];
  answerIndex: number;
}

export const TEST_QUESTIONS: TestQuestion[] = [
  // A1
  { id: 't1', level: 'a1', question: '« Good morning » signifie :', choices: ['Bonsoir', 'Bonjour (le matin)', 'Bonne nuit'], answerIndex: 1 },
  { id: 't2', level: 'a1', question: 'Complétez : « My ____ is Tom. »', choices: ['age', 'name', 'day'], answerIndex: 1 },
  { id: 't3', level: 'a1', question: '« Five » signifie :', choices: ['quatre', 'cinq', 'six'], answerIndex: 1 },
  // A2
  { id: 't4', level: 'a2', question: 'Complétez : « Yesterday, I ____ to the park. »', choices: ['go', 'went', 'gone'], answerIndex: 1 },
  { id: 't5', level: 'a2', question: '« usually » signifie :', choices: ['rarement', 'habituellement', 'toujours'], answerIndex: 1 },
  { id: 't6', level: 'a2', question: 'Il est 7 h 30. On dit :', choices: ['half past seven', 'seven o’clock', 'quarter past seven'], answerIndex: 0 },
  // B1
  { id: 't7', level: 'b1', question: '« I see your point, but… » sert à :', choices: ['saluer', 'exprimer un désaccord poli', 'commander'], answerIndex: 1 },
  { id: 't8', level: 'b1', question: 'Complétez : « While I ____, the phone rang. »', choices: ['read', 'was reading', 'have read'], answerIndex: 1 },
  { id: 't9', level: 'b1', question: '« on the other hand » signifie :', choices: ['en revanche', 'de l’autre côté de la rue', 'par hasard'], answerIndex: 0 },
  // B2
  { id: 't10', level: 'b2', question: '« nevertheless » signifie :', choices: ['néanmoins', 'toujours', 'de nos jours'], answerIndex: 0 },
  { id: 't11', level: 'b2', question: '« to raise concerns » signifie :', choices: ['lever un objet', 'soulever des inquiétudes', 'faire une pause'], answerIndex: 1 },
  { id: 't12', level: 'b2', question: '« a deadline » signifie :', choices: ['une ligne morte', 'une échéance', 'un délai de grâce'], answerIndex: 1 },
  // C1
  { id: 't13', level: 'c1', question: '« to dwell on » signifie :', choices: ['s’appesantir sur', 'habiter', 'dormir'], answerIndex: 0 },
  { id: 't14', level: 'c1', question: '« in a nutshell » signifie :', choices: ['dans une coquille', 'en un mot', 'sous la coquille'], answerIndex: 1 },
  { id: 't15', level: 'c1', question: '« pivotal » signifie :', choices: ['anodin', 'central, décisif', 'flexible'], answerIndex: 1 },
  // C2
  { id: 't16', level: 'c2', question: '« to read between the lines » signifie :', choices: ['lire vite', 'lire entre les lignes', 'relire'], answerIndex: 1 },
  { id: 't17', level: 'c2', question: '« tellingly » signifie :', choices: ['de façon révélatrice', 'bruyamment', 'en racontant'], answerIndex: 0 },
  { id: 't18', level: 'c2', question: '« subtext » signifie :', choices: ['sous-titre', 'sous-texte', 'texte principal'], answerIndex: 1 },
  // Expert
  { id: 't19', level: 'expert', question: '« hereinafter » signifie :', choices: ['avant cela', 'ci-après', 'après coup'], answerIndex: 1 },
  { id: 't20', level: 'expert', question: '« due diligence » signifie :', choices: ['vérification préalable', 'diligence (cheval)', 'retard assumé'], answerIndex: 0 },
];
