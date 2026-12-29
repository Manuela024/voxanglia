export type LevelId = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | 'expert';

export interface Level {
  id: LevelId;
  label: string;
  description: string;
  sortOrder: number;
}

export interface Unit {
  id: string;
  levelId: LevelId;
  title: string;
  description: string;
  sortOrder: number;
}

export interface Word {
  id: string;
  lessonId: string;
  english: string;
  french: string;
  pronunciation?: string;
  example?: string;
  exampleFr?: string;
}

export interface DialogueLine {
  id: string;
  lessonId: string;
  speaker: string;
  english: string;
  french: string;
  sortOrder: number;
}

export type ExerciseType =
  | 'match'
  | 'choice'
  | 'fill'
  | 'order'
  | 'translate'
  | 'listen'
  | 'dialogue';

export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  prompt: string;
  payload: ExercisePayload;
  explanation?: string;
  sortOrder: number;
}

export type ExercisePayload =
  | MatchPayload
  | ChoicePayload
  | FillPayload
  | OrderPayload
  | WritePayload;

export interface MatchPayload {
  type: 'match';
  pairs: { english: string; french: string }[];
}

export interface ChoicePayload {
  type: 'choice';
  sentence: string;
  choices: string[];
  answer: string;
}

export interface FillPayload {
  type: 'fill';
  sentence: string; // contains ___ for the blank
  answer: string;
  alternatives?: string[];
}

export interface OrderPayload {
  type: 'order';
  words: string[];
  answer: string;
}

export interface WritePayload {
  type: 'write';
  sentence: string; // instruction context
  answer: string;
  alternatives?: string[];
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  objective: string;
  summary: string;
  note?: string;
  sortOrder: number;
  words: Word[];
  dialogues: DialogueLine[];
  exercises: Exercise[];
}

export interface DictationSentence {
  id: string;
  levelId: LevelId;
  sentence: string;
  hint?: string;
}

export interface Song {
  id: string;
  levelId: LevelId;
  title: string;
  artist: string;
  goal: string;
  embedRef?: string;
}

export interface LearnerProfile {
  id: string;
  firstName: string;
  levelId: LevelId;
  dailyMinutes: number;
  theme: 'light' | 'dark';
  voiceName: string | null;
  onboardingDone: boolean;
}

export interface LessonResult {
  id: number;
  profileId: string;
  lessonId: string;
  completedAt: string;
  xp: number;
}

export interface WordReviewState {
  id: number;
  profileId: string;
  wordId: string;
  mastery: number;
  nextReview: string;
  answerCount: number;
  correctCount: number;
}

export interface LearningSession {
  id: number;
  profileId: string;
  day: string;
  durationSeconds: number;
  correct: number;
  mistakes: number;
}

export type ActivityKind = 'shadowing' | 'dictation' | 'songs';

export interface ActivityAttempt {
  id: number;
  profileId: string;
  activity: ActivityKind;
  itemId: string;
  score: number;
  createdAt: string;
}
