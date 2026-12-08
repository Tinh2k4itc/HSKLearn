import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  fetchCloudLearningState,
  logPronunciationAttemptCloud,
  mergeLearningStates,
  pushFullCloudState,
  supabase,
} from '../lib/supabase';

export type SrsRating = 0 | 1 | 2 | 3; // 0: Quên, 1: Khó, 2: Nhớ, 3: Dễ

export interface WordProgress {
  wordId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: number; // epoch ms
  lastReviewedAt?: number;
  status: 'new' | 'learning' | 'mastered';
  bookmarked: boolean;
}

export interface GrammarProgress {
  grammarId: string;
  understood: boolean; // 理解 Đã hiểu
  canUse: boolean;     // 会用 Đã biết dùng
}

export interface LessonProgress {
  lessonId: number;
  completedSteps: string[];
  bestQuizScore: number;
  completed: boolean;
  lastVisitedAt?: number;
}

export interface LearningState {
  words: Record<string, WordProgress>;
  grammar: Record<string, GrammarProgress>;
  lessons: Record<number, LessonProgress>;
  xp: number;
  streakDays: number;
  lastStudyDate: string; // YYYY-MM-DD
  totalReviews: number;
  showToneColors: boolean;
  dailyGoalWords: number;
}

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

const STORAGE_KEY = 'new_hsk1_studio_progress_v1';

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getYesterdayKey(): string {
  const d = new Date(Date.now() - 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const DEFAULT_STATE: LearningState = {
  words: {},
  grammar: {},
  lessons: {},
  xp: 0,
  streakDays: 1,
  lastStudyDate: getTodayKey(),
  totalReviews: 0,
  showToneColors: true,
  dailyGoalWords: 20,
};

function computeNextSrs(prev: WordProgress | undefined, wordId: string, rating: SrsRating): WordProgress {
  const now = Date.now();
  const base: WordProgress = prev ?? {
    wordId,
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: now,
    status: 'new',
    bookmarked: false,
  };

  let { easeFactor, intervalDays, repetitions } = base;

  if (rating === 0) {
    repetitions = 0;
    intervalDays = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      ...base,
      easeFactor,
      intervalDays,
      repetitions,
      lastReviewedAt: now,
      nextReviewAt: now + 10 * 60 * 1000,
      status: 'learning',
    };
  }

  if (rating === 1) {
    repetitions = Math.max(1, repetitions);
    intervalDays = intervalDays <= 1 ? 1 : Math.round(intervalDays * 1.2);
    easeFactor = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === 2) {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
  } else {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 4;
    else if (repetitions === 2) intervalDays = 7;
    else intervalDays = Math.round(intervalDays * easeFactor * 1.3);
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  const status: WordProgress['status'] =
    intervalDays >= 6 || repetitions >= 3 ? 'mastered' : 'learning';

  return {
    ...base,
    easeFactor,
    intervalDays,
    repetitions,
    lastReviewedAt: now,
    nextReviewAt: now + intervalDays * 86400 * 1000,
    status,
  };
}

interface LearningContextValue {
  state: LearningState;
  user: User | null;
  cloudStatus: CloudSyncStatus;
  lastCloudSyncAt: number | null;
  syncNowWithCloud: () => Promise<void>;
  signOutCloud: () => Promise<void>;
  reviewWord: (wordId: string, rating: SrsRating) => void;
  toggleWordMasteredQuick: (wordId: string) => void;
  toggleWordBookmark: (wordId: string) => void;
  toggleGrammarState: (grammarId: string, field: 'understood' | 'canUse') => void;
  markLessonStepDone: (lessonId: number, step: string) => void;
  recordLessonQuizScore: (lessonId: number, scorePercent: number) => void;
  recordPronunciationScore: (params: {
    lessonId: number;
    targetHanzi: string;
    recognizedHanzi: string;
    accuracyScore: number;
  }) => void;
  toggleToneColors: () => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_STATE;
      const parsed = JSON.parse(saved) as Partial<LearningState>;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        words: parsed.words ?? {},
        grammar: parsed.grammar ?? {},
        lessons: parsed.lessons ?? {},
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [user, setUser] = useState<User | null>(null);
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>('idle');
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<number | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;
  const initialHydratedUserRef = useRef<string | null>(null);
  const debounceTimerRef = useRef<number | null>(null);

  // Persist locally off the synchronous click frame so animations remain 60fps
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore quota errors
      }
    }, 120);
    return () => window.clearTimeout(t);
  }, [state]);

  // Hydrate & merge when user signs in
  const hydrateAndMergeForUser = async (activeUser: User) => {
    setCloudStatus('syncing');
    try {
      const cloudData = await fetchCloudLearningState(activeUser.id);
      const merged = cloudData
        ? mergeLearningStates(stateRef.current, cloudData)
        : stateRef.current;

      setState(merged);
      stateRef.current = merged;

      const ok = await pushFullCloudState(
        activeUser.id,
        activeUser.email,
        activeUser.user_metadata?.display_name,
        merged
      );
      setCloudStatus(ok ? 'synced' : 'error');
      if (ok) setLastCloudSyncAt(Date.now());
    } catch {
      setCloudStatus('error');
    }
  };

  // Subscribe to Supabase Auth session
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user ?? null;
      setUser(u);
      if (u && initialHydratedUserRef.current !== u.id) {
        initialHydratedUserRef.current = u.id;
        hydrateAndMergeForUser(u);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u && initialHydratedUserRef.current !== u.id) {
        initialHydratedUserRef.current = u.id;
        hydrateAndMergeForUser(u);
      } else if (!u) {
        initialHydratedUserRef.current = null;
        setCloudStatus('idle');
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  // Debounced auto-push to Supabase whenever state updates while signed in
  useEffect(() => {
    if (!user || initialHydratedUserRef.current !== user.id) return;

    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(async () => {
      setCloudStatus('syncing');
      try {
        const ok = await pushFullCloudState(
          user.id,
          user.email,
          user.user_metadata?.display_name,
          stateRef.current
        );
        setCloudStatus(ok ? 'synced' : 'error');
        if (ok) setLastCloudSyncAt(Date.now());
      } catch {
        setCloudStatus('error');
      }
    }, 1200);

    return () => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [state, user]);

  const syncNowWithCloud = async () => {
    if (!user) return;
    await hydrateAndMergeForUser(user);
  };

  const signOutCloud = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCloudStatus('idle');
  };

  const touchActivity = (
    prev: LearningState,
    addedXp: number
  ): Pick<LearningState, 'xp' | 'streakDays' | 'lastStudyDate'> => {
    const today = getTodayKey();
    let streak = prev.streakDays || 1;
    if (prev.lastStudyDate !== today) {
      streak = prev.lastStudyDate === getYesterdayKey() ? streak + 1 : 1;
    }
    return {
      xp: prev.xp + addedXp,
      streakDays: streak,
      lastStudyDate: today,
    };
  };

  const reviewWord = (wordId: string, rating: SrsRating) => {
    setState((prev) => {
      const updatedWord = computeNextSrs(prev.words[wordId], wordId, rating);
      const xpGain = rating === 0 ? 3 : rating === 1 ? 6 : rating === 2 ? 10 : 12;
      return {
        ...prev,
        ...touchActivity(prev, xpGain),
        totalReviews: prev.totalReviews + 1,
        words: {
          ...prev.words,
          [wordId]: updatedWord,
        },
      };
    });
  };

  const toggleWordMasteredQuick = (wordId: string) => {
    setState((prev) => {
      const existing = prev.words[wordId];
      const now = Date.now();
      const willMaster = existing?.status !== 'mastered';
      const next: WordProgress = willMaster
        ? {
            wordId,
            easeFactor: existing?.easeFactor ?? 2.6,
            intervalDays: 7,
            repetitions: Math.max(3, existing?.repetitions ?? 3),
            nextReviewAt: now + 7 * 86400 * 1000,
            lastReviewedAt: now,
            status: 'mastered',
            bookmarked: existing?.bookmarked ?? false,
          }
        : {
            wordId,
            easeFactor: existing?.easeFactor ?? 2.5,
            intervalDays: 1,
            repetitions: 1,
            nextReviewAt: now,
            lastReviewedAt: now,
            status: 'learning',
            bookmarked: existing?.bookmarked ?? false,
          };
      return {
        ...prev,
        ...touchActivity(prev, willMaster ? 8 : 0),
        words: {
          ...prev.words,
          [wordId]: next,
        },
      };
    });
  };

  const toggleWordBookmark = (wordId: string) => {
    setState((prev) => {
      const existing = prev.words[wordId];
      const next: WordProgress = existing
        ? { ...existing, bookmarked: !existing.bookmarked }
        : {
            wordId,
            easeFactor: 2.5,
            intervalDays: 0,
            repetitions: 0,
            nextReviewAt: Date.now(),
            status: 'new',
            bookmarked: true,
          };
      return {
        ...prev,
        words: {
          ...prev.words,
          [wordId]: next,
        },
      };
    });
  };

  const toggleGrammarState = (grammarId: string, field: 'understood' | 'canUse') => {
    setState((prev) => {
      const cur = prev.grammar[grammarId] ?? { grammarId, understood: false, canUse: false };
      const nextVal = !cur[field];
      const updated: GrammarProgress = {
        ...cur,
        [field]: nextVal,
        understood:
          field === 'canUse' && nextVal
            ? true
            : field === 'understood' && !nextVal
            ? false
            : cur.understood,
        canUse: field === 'understood' && !nextVal ? false : field === 'canUse' ? nextVal : cur.canUse,
      };
      return {
        ...prev,
        ...touchActivity(prev, nextVal ? 15 : 0),
        grammar: {
          ...prev.grammar,
          [grammarId]: updated,
        },
      };
    });
  };

  const markLessonStepDone = (lessonId: number, step: string) => {
    setState((prev) => {
      const cur = prev.lessons[lessonId] ?? {
        lessonId,
        completedSteps: [],
        bestQuizScore: 0,
        completed: false,
      };
      const already = cur.completedSteps.includes(step);
      const completedSteps = already ? cur.completedSteps : [...cur.completedSteps, step];
      const completed = completedSteps.length >= 4 || cur.bestQuizScore >= 70;
      return {
        ...prev,
        ...touchActivity(prev, already ? 0 : 20),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...cur,
            completedSteps,
            completed,
            lastVisitedAt: Date.now(),
          },
        },
      };
    });
  };

  const recordLessonQuizScore = (lessonId: number, scorePercent: number) => {
    setState((prev) => {
      const cur = prev.lessons[lessonId] ?? {
        lessonId,
        completedSteps: [],
        bestQuizScore: 0,
        completed: false,
      };
      const completedSteps = cur.completedSteps.includes('practice')
        ? cur.completedSteps
        : [...cur.completedSteps, 'practice'];
      const bestQuizScore = Math.max(cur.bestQuizScore, scorePercent);
      const completed = bestQuizScore >= 70 || completedSteps.length >= 4;
      return {
        ...prev,
        ...touchActivity(prev, Math.round(scorePercent / 2)),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...cur,
            completedSteps,
            bestQuizScore,
            completed,
            lastVisitedAt: Date.now(),
          },
        },
      };
    });
  };

  const recordPronunciationScore = (params: {
    lessonId: number;
    targetHanzi: string;
    recognizedHanzi: string;
    accuracyScore: number;
  }) => {
    const bonusXp = params.accuracyScore >= 85 ? 10 : params.accuracyScore >= 60 ? 5 : 2;
    setState((prev) => ({
      ...prev,
      ...touchActivity(prev, bonusXp),
    }));

    if (user) {
      logPronunciationAttemptCloud({
        userId: user.id,
        ...params,
      }).catch(() => {});
    }
  };

  const toggleToneColors = () => {
    setState((prev) => ({ ...prev, showToneColors: !prev.showToneColors }));
  };

  const exportProgressJson = () => JSON.stringify(state, null, 2);

  const importProgressJson = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as Partial<LearningState>;
      if (typeof parsed !== 'object' || !parsed) return false;
      setState({
        ...DEFAULT_STATE,
        ...parsed,
        words: parsed.words ?? {},
        grammar: parsed.grammar ?? {},
        lessons: parsed.lessons ?? {},
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetProgress = () => {
    setState({ ...DEFAULT_STATE, lastStudyDate: getTodayKey() });
  };

  const value = useMemo<LearningContextValue>(
    () => ({
      state,
      user,
      cloudStatus,
      lastCloudSyncAt,
      syncNowWithCloud,
      signOutCloud,
      reviewWord,
      toggleWordMasteredQuick,
      toggleWordBookmark,
      toggleGrammarState,
      markLessonStepDone,
      recordLessonQuizScore,
      recordPronunciationScore,
      toggleToneColors,
      exportProgressJson,
      importProgressJson,
      resetProgress,
    }),
    [state, user, cloudStatus, lastCloudSyncAt]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
