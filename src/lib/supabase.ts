import { createClient } from '@supabase/supabase-js';
import type {
  GrammarProgress,
  LearningState,
  LessonProgress,
  WordProgress,
} from '../context/LearningContext';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://nmpykornfycjljfrejtz.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_iKGtRE9AQfU9ydenOtyGkg_f45zjVJE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export interface CloudProfileRow {
  id: string;
  email: string | null;
  display_name: string | null;
  xp: number;
  streak_days: number;
  last_study_date: string;
  total_reviews: number;
  show_tone_colors: boolean;
  daily_goal_words: number;
}

export async function fetchCloudLearningState(
  userId: string
): Promise<Partial<LearningState> | null> {
  const [profileRes, wordsRes, grammarRes, lessonsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('user_word_progress').select('*').eq('user_id', userId),
    supabase.from('user_grammar_progress').select('*').eq('user_id', userId),
    supabase.from('user_lesson_progress').select('*').eq('user_id', userId),
  ]);

  if (profileRes.error && wordsRes.error) {
    return null;
  }

  const words: Record<string, WordProgress> = {};
  for (const row of wordsRes.data ?? []) {
    words[row.word_id] = {
      wordId: row.word_id,
      easeFactor: Number(row.ease_factor ?? 2.5),
      intervalDays: Number(row.interval_days ?? 0),
      repetitions: Number(row.repetitions ?? 0),
      nextReviewAt: row.next_review_at ? new Date(row.next_review_at).getTime() : Date.now(),
      lastReviewedAt: row.last_reviewed_at
        ? new Date(row.last_reviewed_at).getTime()
        : undefined,
      status: (row.status as WordProgress['status']) ?? 'new',
      bookmarked: Boolean(row.bookmarked),
    };
  }

  const grammar: Record<string, GrammarProgress> = {};
  for (const row of grammarRes.data ?? []) {
    grammar[row.grammar_id] = {
      grammarId: row.grammar_id,
      understood: Boolean(row.understood),
      canUse: Boolean(row.can_use),
    };
  }

  const lessons: Record<number, LessonProgress> = {};
  for (const row of lessonsRes.data ?? []) {
    lessons[Number(row.lesson_id)] = {
      lessonId: Number(row.lesson_id),
      completedSteps: Array.isArray(row.completed_steps) ? row.completed_steps : [],
      bestQuizScore: Number(row.best_quiz_score ?? 0),
      completed: Boolean(row.completed),
      lastVisitedAt: row.last_visited_at
        ? new Date(row.last_visited_at).getTime()
        : undefined,
    };
  }

  const prof = profileRes.data as CloudProfileRow | null;
  return {
    words,
    grammar,
    lessons,
    xp: prof?.xp ?? 0,
    streakDays: prof?.streak_days ?? 1,
    lastStudyDate: prof?.last_study_date ?? new Date().toISOString().slice(0, 10),
    totalReviews: prof?.total_reviews ?? 0,
    showToneColors: prof?.show_tone_colors ?? true,
    dailyGoalWords: prof?.daily_goal_words ?? 20,
  };
}

export function mergeLearningStates(
  local: LearningState,
  cloud: Partial<LearningState>
): LearningState {
  // Merge words (prefer item with newer lastReviewedAt or higher mastery)
  const mergedWords: Record<string, WordProgress> = { ...local.words };
  for (const [wordId, cWord] of Object.entries(cloud.words ?? {})) {
    const lWord = mergedWords[wordId];
    if (!lWord) {
      mergedWords[wordId] = cWord;
    } else {
      const lTime = lWord.lastReviewedAt ?? 0;
      const cTime = cWord.lastReviewedAt ?? 0;
      const winner = cTime >= lTime ? cWord : lWord;
      mergedWords[wordId] = {
        ...winner,
        bookmarked: Boolean(lWord.bookmarked || cWord.bookmarked),
      };
    }
  }

  // Merge grammar (union of understood / canUse)
  const mergedGrammar: Record<string, GrammarProgress> = { ...local.grammar };
  for (const [gId, cGram] of Object.entries(cloud.grammar ?? {})) {
    const lGram = mergedGrammar[gId];
    if (!lGram) {
      mergedGrammar[gId] = cGram;
    } else {
      const canUse = Boolean(lGram.canUse || cGram.canUse);
      const understood = Boolean(canUse || lGram.understood || cGram.understood);
      mergedGrammar[gId] = { grammarId: gId, understood, canUse };
    }
  }

  // Merge lessons (union of completedSteps, max of bestQuizScore)
  const mergedLessons: Record<number, LessonProgress> = { ...local.lessons };
  for (const [rawId, cLes] of Object.entries(cloud.lessons ?? {})) {
    const id = Number(rawId);
    const lLes = mergedLessons[id];
    if (!lLes) {
      mergedLessons[id] = cLes;
    } else {
      const steps = Array.from(
        new Set([...(lLes.completedSteps ?? []), ...(cLes.completedSteps ?? [])])
      );
      const bestQuizScore = Math.max(lLes.bestQuizScore ?? 0, cLes.bestQuizScore ?? 0);
      mergedLessons[id] = {
        lessonId: id,
        completedSteps: steps,
        bestQuizScore,
        completed: Boolean(lLes.completed || cLes.completed || steps.length >= 4 || bestQuizScore >= 70),
        lastVisitedAt: Math.max(lLes.lastVisitedAt ?? 0, cLes.lastVisitedAt ?? 0) || Date.now(),
      };
    }
  }

  return {
    words: mergedWords,
    grammar: mergedGrammar,
    lessons: mergedLessons,
    xp: Math.max(local.xp, cloud.xp ?? 0),
    streakDays: Math.max(local.streakDays, cloud.streakDays ?? 1),
    lastStudyDate:
      (cloud.lastStudyDate ?? '') > local.lastStudyDate
        ? cloud.lastStudyDate!
        : local.lastStudyDate,
    totalReviews: Math.max(local.totalReviews, cloud.totalReviews ?? 0),
    showToneColors: cloud.showToneColors ?? local.showToneColors,
    dailyGoalWords: cloud.dailyGoalWords ?? local.dailyGoalWords,
  };
}

export async function pushFullCloudState(
  userId: string,
  email: string | undefined,
  displayName: string | undefined,
  state: LearningState
): Promise<boolean> {
  const nowIso = new Date().toISOString();

  const { error: profErr } = await supabase.from('profiles').upsert(
    {
      id: userId,
      email: email ?? null,
      ...(displayName ? { display_name: displayName } : {}),
      xp: state.xp,
      streak_days: state.streakDays,
      last_study_date: state.lastStudyDate,
      total_reviews: state.totalReviews,
      show_tone_colors: state.showToneColors,
      daily_goal_words: state.dailyGoalWords,
      updated_at: nowIso,
    },
    { onConflict: 'id' }
  );

  if (profErr) return false;

  const wordRows = Object.values(state.words).map((w) => ({
    user_id: userId,
    word_id: w.wordId,
    ease_factor: w.easeFactor,
    interval_days: w.intervalDays,
    repetitions: w.repetitions,
    next_review_at: new Date(w.nextReviewAt).toISOString(),
    last_reviewed_at: w.lastReviewedAt ? new Date(w.lastReviewedAt).toISOString() : null,
    status: w.status,
    bookmarked: w.bookmarked,
    updated_at: nowIso,
  }));

  if (wordRows.length > 0) {
    await supabase
      .from('user_word_progress')
      .upsert(wordRows, { onConflict: 'user_id,word_id' });
  }

  const grammarRows = Object.values(state.grammar).map((g) => ({
    user_id: userId,
    grammar_id: g.grammarId,
    understood: g.understood,
    can_use: g.canUse,
    updated_at: nowIso,
  }));

  if (grammarRows.length > 0) {
    await supabase
      .from('user_grammar_progress')
      .upsert(grammarRows, { onConflict: 'user_id,grammar_id' });
  }

  const lessonRows = Object.values(state.lessons).map((l) => ({
    user_id: userId,
    lesson_id: l.lessonId,
    completed_steps: l.completedSteps,
    best_quiz_score: l.bestQuizScore,
    completed: l.completed,
    last_visited_at: l.lastVisitedAt ? new Date(l.lastVisitedAt).toISOString() : nowIso,
    updated_at: nowIso,
  }));

  if (lessonRows.length > 0) {
    await supabase
      .from('user_lesson_progress')
      .upsert(lessonRows, { onConflict: 'user_id,lesson_id' });
  }

  return true;
}

export async function logPronunciationAttemptCloud(params: {
  userId: string;
  lessonId: number;
  targetHanzi: string;
  recognizedHanzi: string;
  accuracyScore: number;
}): Promise<void> {
  await supabase.from('pronunciation_attempts').insert({
    user_id: params.userId,
    lesson_id: params.lessonId,
    target_hanzi: params.targetHanzi,
    recognized_hanzi: params.recognizedHanzi,
    accuracy_score: params.accuracyScore,
  });
}
