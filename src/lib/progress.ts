import type {
  ActivityAttempt,
  ActivityKind,
  DictationSentence,
  Lesson,
  LessonResult,
  LearnerProfile,
  LevelId,
  Song,
  Unit,
  Word,
  WordReviewState,
  LearningSession,
} from './types';
import { supabase } from './supabaseClient';
import {
  DICTATION_SENTENCES,
  LEVELS,
  LESSONS,
  SONGS,
  UNITS,
} from '@/content/catalogue';

// Local fallbacks used when the database cannot be reached.
// The DB remains the source of truth; these only keep the app usable offline.

export interface ProgressData {
  profile: LearnerProfile | null;
  lessonResults: { lessonId: string; completedAt: string; xp: number }[];
  wordReview: {
    wordId: string;
    mastery: number;
    nextReview: string;
    answerCount: number;
    correctCount: number;
  }[];
  sessions: { day: string; durationSeconds: number; correct: number; mistakes: number }[];
  attempts: { activity: string; itemId: string; score: number; createdAt: string }[];
}

export function exportProgress(data: ProgressData): string {
  return JSON.stringify(data, null, 2);
}

export function downloadProgress(data: ProgressData) {
  const blob = new Blob([exportProgress(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'voxanglia-progress.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function parseProgress(json: string): ProgressData | null {
  try {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as ProgressData;
  } catch {
    return null;
  }
}

export async function loadAllContent(): Promise<{
  levels: typeof LEVELS;
  units: Unit[];
  lessons: Lesson[];
  dictation: DictationSentence[];
  songs: Song[];
  source: 'db' | 'local';
}> {
  try {
    const [levelsRes, unitsRes, lessonsRes, wordsRes, dialoguesRes, exercisesRes, dictationRes, songsRes] =
      await Promise.all([
        supabase.from('levels').select('*').order('sort_order'),
        supabase.from('units').select('*').order('sort_order'),
        supabase.from('lessons').select('*').order('sort_order'),
        supabase.from('words').select('*'),
        supabase.from('dialogues').select('*').order('sort_order'),
        supabase.from('exercises').select('*').order('sort_order'),
        supabase.from('dictation_sentences').select('*'),
        supabase.from('songs').select('*'),
      ]);

    if (
      levelsRes.error ||
      unitsRes.error ||
      lessonsRes.error ||
      wordsRes.error ||
      dialoguesRes.error ||
      exercisesRes.error ||
      dictationRes.error ||
      songsRes.error
    ) {
      throw new Error('Content load error');
    }

    const wordsByLesson = new Map<string, Word[]>();
    for (const w of wordsRes.data ?? []) {
      const list = wordsByLesson.get(w.lesson_id) ?? [];
      list.push({
        id: w.id,
        lessonId: w.lesson_id,
        english: w.english,
        french: w.french,
        pronunciation: w.pronunciation ?? undefined,
        example: w.example ?? undefined,
        exampleFr: w.example_fr ?? undefined,
      });
      wordsByLesson.set(w.lesson_id, list);
    }

    const dialoguesByLesson = new Map<string, typeof dialoguesRes.data>();
    for (const d of dialoguesRes.data ?? []) {
      const list = dialoguesByLesson.get(d.lesson_id) ?? [];
      list.push(d);
      dialoguesByLesson.set(d.lesson_id, list);
    }

    const exercisesByLesson = new Map<string, typeof exercisesRes.data>();
    for (const e of exercisesRes.data ?? []) {
      const list = exercisesByLesson.get(e.lesson_id) ?? [];
      list.push(e);
      exercisesByLesson.set(e.lesson_id, list);
    }

    const lessons: Lesson[] = (lessonsRes.data ?? []).map((l) => ({
      id: l.id,
      unitId: l.unit_id,
      title: l.title,
      objective: l.objective,
      summary: l.summary,
      note: l.note ?? undefined,
      sortOrder: l.sort_order,
      words: wordsByLesson.get(l.id) ?? [],
      dialogues: (dialoguesByLesson.get(l.id) ?? []).map((d) => ({
        id: d.id,
        lessonId: d.lesson_id,
        speaker: d.speaker,
        english: d.english,
        french: d.french,
        sortOrder: d.sort_order,
      })),
      exercises: (exercisesByLesson.get(l.id) ?? []).map((e) => ({
        id: e.id,
        lessonId: e.lesson_id,
        type: e.type,
        prompt: e.prompt,
        payload: e.payload,
        explanation: e.explanation ?? undefined,
        sortOrder: e.sort_order,
      })),
    }));

    return {
      levels: (levelsRes.data ?? []).map((l) => ({
        id: l.id as LevelId,
        label: l.label,
        description: l.description,
        sortOrder: l.sort_order,
      })),
      units: (unitsRes.data ?? []).map((u) => ({
        id: u.id,
        levelId: u.level_id as LevelId,
        title: u.title,
        description: u.description,
        sortOrder: u.sort_order,
      })),
      lessons,
      dictation: (dictationRes.data ?? []).map((d) => ({
        id: d.id,
        levelId: d.level_id as LevelId,
        sentence: d.sentence,
        hint: d.hint ?? undefined,
      })),
      songs: (songsRes.data ?? []).map((s) => ({
        id: s.id,
        levelId: s.level_id as LevelId,
        title: s.title,
        artist: s.artist,
        goal: s.goal,
        embedRef: s.embed_ref ?? undefined,
      })),
      source: 'db',
    };
  } catch {
    return {
      levels: LEVELS,
      units: UNITS,
      lessons: LESSONS,
      dictation: DICTATION_SENTENCES,
      songs: SONGS,
      source: 'local',
    };
  }
}

const PROFILE_ID = 'default';

export async function loadProfile(): Promise<LearnerProfile | null> {
  const { data, error } = await supabase
    .from('learner_profiles')
    .select('*')
    .eq('id', PROFILE_ID)
    .maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    firstName: data.first_name,
    levelId: data.level_id as LevelId,
    dailyMinutes: data.daily_minutes,
    theme: data.theme as 'light' | 'dark',
    voiceName: data.voice_name,
    onboardingDone: data.onboarding_done,
  };
}

export async function saveProfile(profile: LearnerProfile): Promise<void> {
  await supabase.from('learner_profiles').upsert({
    id: profile.id,
    first_name: profile.firstName,
    level_id: profile.levelId,
    daily_minutes: profile.dailyMinutes,
    theme: profile.theme,
    voice_name: profile.voiceName,
    onboarding_done: profile.onboardingDone,
    updated_at: new Date().toISOString(),
  });
}

export async function loadLessonResults(profileId: string): Promise<LessonResult[]> {
  const { data, error } = await supabase
    .from('lesson_results')
    .select('*')
    .eq('profile_id', profileId)
    .order('completed_at', { ascending: false });
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    profileId: r.profile_id,
    lessonId: r.lesson_id,
    completedAt: r.completed_at,
    xp: r.xp,
  }));
}

export async function saveLessonResult(profileId: string, lessonId: string, xp: number): Promise<void> {
  await supabase.from('lesson_results').insert({ profile_id: profileId, lesson_id: lessonId, xp });
}

export async function loadWordReview(profileId: string): Promise<WordReviewState[]> {
  const { data, error } = await supabase
    .from('word_review')
    .select('*')
    .eq('profile_id', profileId);
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    profileId: r.profile_id,
    wordId: r.word_id,
    mastery: r.mastery,
    nextReview: r.next_review,
    answerCount: r.answer_count,
    correctCount: r.correct_count,
  }));
}

export async function saveWordReview(profileId: string, wordId: string, correct: boolean): Promise<void> {
  const { data } = await supabase
    .from('word_review')
    .select('*')
    .eq('profile_id', profileId)
    .eq('word_id', wordId)
    .maybeSingle();

  const masteryDelta = correct ? 1 : -1;
  const mastery = Math.max(0, Math.min(5, (data?.mastery ?? 0) + masteryDelta));
  const daysAhead = mastery <= 1 ? 1 : mastery === 2 ? 2 : mastery === 3 ? 4 : mastery === 4 ? 7 : 14;
  const next = new Date();
  next.setDate(next.getDate() + daysAhead);

  if (data) {
    await supabase
      .from('word_review')
      .update({
        mastery,
        next_review: next.toISOString().slice(0, 10),
        answer_count: data.answer_count + 1,
        correct_count: data.correct_count + (correct ? 1 : 0),
        updated_at: new Date().toISOString(),
      })
      .eq('id', data.id);
  } else {
    await supabase.from('word_review').insert({
      profile_id: profileId,
      word_id: wordId,
      mastery,
      next_review: next.toISOString().slice(0, 10),
      answer_count: 1,
      correct_count: correct ? 1 : 0,
    });
  }
}

export async function loadSessions(profileId: string): Promise<LearningSession[]> {
  const { data, error } = await supabase
    .from('learning_sessions')
    .select('*')
    .eq('profile_id', profileId)
    .order('day', { ascending: false });
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    profileId: r.profile_id,
    day: r.day,
    durationSeconds: r.duration_seconds,
    correct: r.correct,
    mistakes: r.mistakes,
  }));
}

export async function saveSession(profileId: string, durationSeconds: number, correct: number, mistakes: number): Promise<void> {
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await supabase
    .from('learning_sessions')
    .select('*')
    .eq('profile_id', profileId)
    .eq('day', today)
    .maybeSingle();
  if (data) {
    await supabase
      .from('learning_sessions')
      .update({
        duration_seconds: data.duration_seconds + durationSeconds,
        correct: data.correct + correct,
        mistakes: data.mistakes + mistakes,
      })
      .eq('id', data.id);
  } else {
    await supabase.from('learning_sessions').insert({
      profile_id: profileId,
      day: today,
      duration_seconds: durationSeconds,
      correct,
      mistakes,
    });
  }
}

export async function loadAttempts(profileId: string, activity?: ActivityKind): Promise<ActivityAttempt[]> {
  let query = supabase
    .from('activity_attempts')
    .select('*')
    .eq('profile_id', profileId)
    .order('created_at', { ascending: false });
  if (activity) query = query.eq('activity', activity);
  const { data, error } = await query;
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    profileId: r.profile_id,
    activity: r.activity as ActivityKind,
    itemId: r.item_id,
    score: r.score,
    createdAt: r.created_at,
  }));
}

export async function saveAttempt(profileId: string, activity: ActivityKind, itemId: string, score: number): Promise<void> {
  await supabase.from('activity_attempts').insert({
    profile_id: profileId,
    activity,
    item_id: itemId,
    score,
  });
}

export async function clearProgress(profileId: string): Promise<void> {
  await Promise.all([
    supabase.from('lesson_results').delete().eq('profile_id', profileId),
    supabase.from('word_review').delete().eq('profile_id', profileId),
    supabase.from('learning_sessions').delete().eq('profile_id', profileId),
    supabase.from('activity_attempts').delete().eq('profile_id', profileId),
  ]);
}
