import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Keyboard,
  ListChecks,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VocabItem } from '../types/curriculum';
import { ALL_VOCABULARY } from '../data/curriculumIndex';
import { POS_LABELS } from '../data/foundationData';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from './TonePinyin';
import { speakChinese } from '../utils/speech';
import { triggerHaptic } from '../utils/nativeBridge';
import { gsap, prefersReducedMotion, useGSAP } from '../utils/gsapSetup';

type ArenaSubMode = 'quiz' | 'typing';
type QuizDirection = 'mixed' | 'zh-to-vi' | 'vi-to-zh' | 'zh-to-pinyin';
type TypingTargetMode = 'hanzi' | 'pinyin' | 'dictation';

interface VocabPracticeArenaProps {
  words: VocabItem[];
  initialMode?: ArenaSubMode;
  scopeLabel?: string;
  /** Stable key representing the user's filter selection (does NOT change when SRS progress updates) */
  deckKey?: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeHanzi(str: string): string {
  return str.replace(/[\s，。！？、!?,.;:★]/g, '').trim();
}

const TONE_VOWELS = [
  'ā', 'á', 'ǎ', 'à',
  'ē', 'é', 'ě', 'è',
  'ī', 'í', 'ǐ', 'ì',
  'ō', 'ó', 'ǒ', 'ò',
  'ū', 'ú', 'ǔ', 'ù',
  'ǖ', 'ǘ', 'ǚ', 'ǜ',
];

function convertNumberedPinyinCheck(typed: string, word: VocabItem): {
  exactToneMatch: boolean;
  plainMatch: boolean;
} {
  const cleanTyped = typed.trim().toLowerCase().replace(/\s+/g, ' ');
  const cleanExact = word.pinyin.trim().toLowerCase().replace(/\s+/g, ' ');
  const cleanPlain = word.pinyinPlain.trim().toLowerCase().replace(/\s+/g, ' ');

  const expectedNumbered = cleanPlain
    .split(' ')
    .map((syl, idx) => {
      const t = word.tones[idx] ?? 0;
      return t > 0 ? `${syl}${t}` : syl;
    })
    .join(' ');

  const noSpaceTyped = cleanTyped.replace(/\s+/g, '');
  const exactToneMatch =
    cleanTyped === cleanExact ||
    noSpaceTyped === cleanExact.replace(/\s+/g, '') ||
    cleanTyped === expectedNumbered ||
    noSpaceTyped === expectedNumbered.replace(/\s+/g, '');

  const strippedTyped = cleanTyped
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[0-5]/g, '')
    .replace(/[’']/g, '')
    .replace(/\s+/g, '');

  const plainMatch =
    exactToneMatch || strippedTyped === cleanPlain.replace(/[’'\s]+/g, '');

  return { exactToneMatch, plainMatch };
}

export const VocabPracticeArena: React.FC<VocabPracticeArenaProps> = ({
  words,
  initialMode = 'quiz',
  scopeLabel,
  deckKey = 'default',
}) => {
  const { reviewWord } = useLearning();
  const [subMode, setSubMode] = useState<ArenaSubMode>(initialMode);

  // Keep latest words in a ref so SRS state updates never inadvertently wipe an active quiz!
  const latestWordsRef = useRef<VocabItem[]>(words);
  latestWordsRef.current = words;

  // Snapshot pool used for distractors during the current session
  const sessionPoolRef = useRef<VocabItem[]>(words.length >= 4 ? words : ALL_VOCABULARY);

  const [queue, setQueue] = useState<VocabItem[]>(() => shuffle(words));
  const [cursor, setCursor] = useState(0);
  const [wrongWords, setWrongWords] = useState<VocabItem[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Multiple-choice Quiz State
  const [quizDirection, setQuizDirection] = useState<QuizDirection>('mixed');
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [autoNextOnCorrect, setAutoNextOnCorrect] = useState(false);
  const autoNextTimerRef = useRef<number | null>(null);

  // Typing State
  const [typingMode, setTypingMode] = useState<TypingTargetMode>('hanzi');
  const [strictPinyinTones, setStrictPinyinTones] = useState(false);
  const [typedInput, setTypedInput] = useState('');
  const [typingChecked, setTypingChecked] = useState<null | { ok: boolean; note?: string }>(null);
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const arenaRootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSubMode(initialMode);
  }, [initialMode]);

  const clearAutoTimer = () => {
    if (autoNextTimerRef.current) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  };

  const restartDeck = useCallback((customPool?: VocabItem[]) => {
    clearAutoTimer();
    const base = customPool && customPool.length > 0 ? customPool : latestWordsRef.current;
    sessionPoolRef.current =
      latestWordsRef.current.length >= 4 ? [...latestWordsRef.current] : ALL_VOCABULARY;
    setQueue(shuffle(base));
    setCursor(0);
    setWrongWords([]);
    setCorrectCount(0);
    setStreakCount(0);
    setFinished(false);
    setPickedOption(null);
    setTypedInput('');
    setTypingChecked(null);
    setShowHint(false);
  }, []);

  // ONLY reset deck when user explicitly changes filter key or quiz/typing mode — NEVER when SRS state updates!
  useEffect(() => {
    restartDeck();
    return () => clearAutoTimer();
  }, [deckKey, subMode, quizDirection, typingMode, restartDeck]);

  const currentWord = queue[cursor] ?? null;

  // GSAP Question & Options Stagger Entrance
  useGSAP(
    () => {
      if (!arenaRootRef.current || prefersReducedMotion() || finished) return;
      const promptEl = arenaRootRef.current.querySelector('[data-gsap="quiz-prompt"]');
      const opts = arenaRootRef.current.querySelectorAll('.quiz-option-btn');

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (promptEl) {
        tl.fromTo(
          promptEl,
          { y: 10, scale: 0.96, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.28, clearProps: 'transform,opacity,visibility' },
          0
        );
      }
      if (opts.length > 0) {
        tl.fromTo(
          opts,
          { y: 14, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.28,
            stagger: 0.042,
            clearProps: 'transform,opacity,visibility',
          },
          0.05
        );
      }
    },
    { scope: arenaRootRef, dependencies: [currentWord?.id, cursor, subMode, finished] }
  );

  // GSAP Feedback Banner Slide-In & Selected Option Reaction
  useGSAP(
    () => {
      if (!arenaRootRef.current || prefersReducedMotion()) return;
      if (!pickedOption && !typingChecked) return;

      const banner = arenaRootRef.current.querySelector('.quiz-feedback-banner');
      if (banner) {
        gsap.fromTo(
          banner,
          { y: 12, scale: 0.985, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(1.4)' }
        );
      }

      const rightBtn = arenaRootRef.current.querySelector('.quiz-option-btn.is-correct');
      const wrongBtn = arenaRootRef.current.querySelector('.quiz-option-btn.is-wrong');

      if (rightBtn) {
        gsap.fromTo(
          rightBtn,
          { scale: 0.97 },
          { scale: 1, duration: 0.36, ease: 'back.out(2.4)', clearProps: 'transform' }
        );
      }
      if (wrongBtn) {
        gsap
          .timeline()
          .to(wrongBtn, { x: -7, duration: 0.055 })
          .to(wrongBtn, { x: 7, duration: 0.07 })
          .to(wrongBtn, { x: -5, duration: 0.065 })
          .to(wrongBtn, { x: 4, duration: 0.06 })
          .to(wrongBtn, { x: 0, duration: 0.06, clearProps: 'transform' });
      }
    },
    { scope: arenaRootRef, dependencies: [pickedOption, Boolean(typingChecked)] }
  );

  const advanceNext = useCallback(() => {
    clearAutoTimer();
    setCursor((prevCursor) => {
      if (prevCursor + 1 >= queue.length) {
        setFinished(true);
        return prevCursor;
      }
      setPickedOption(null);
      setTypedInput('');
      setTypingChecked(null);
      setShowHint(false);
      return prevCursor + 1;
    });
  }, [queue.length]);

  // Auto-focus typing input and auto-play audio in dictation mode
  useEffect(() => {
    if (subMode === 'typing' && currentWord && !finished) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      if (typingMode === 'dictation' && !typingChecked) {
        speakChinese(currentWord.hanzi, { rate: 0.88 });
      }
      return () => window.clearTimeout(t);
    }
  }, [subMode, cursor, currentWord?.id, typingMode, finished]);

  // Frozen 4-option generator per question (keyed strictly on currentWord.id + cursor + quizDirection)
  const quizQuestion = useMemo(() => {
    if (!currentWord) return null;
    const effectiveDir: Exclude<QuizDirection, 'mixed'> =
      quizDirection !== 'mixed'
        ? quizDirection
        : (['zh-to-vi', 'vi-to-zh', 'zh-to-pinyin'] as const)[cursor % 3];

    const pool = sessionPoolRef.current.length >= 4 ? sessionPoolRef.current : ALL_VOCABULARY;
    const distractors = shuffle(pool.filter((w) => w.id !== currentWord.id)).slice(0, 3);
    const optionPool = shuffle([currentWord, ...distractors]);

    return {
      direction: effectiveDir,
      options: optionPool,
    };
  }, [currentWord?.id, quizDirection, cursor]);

  const handlePickQuizOption = useCallback(
    (chosen: VocabItem) => {
      if (!currentWord || pickedOption) return;
      const isCorrect = chosen.id === currentWord.id;

      // 1. Update local visual feedback state FIRST for instant 60fps button & banner animation
      triggerHaptic(isCorrect ? 'success' : 'error');
      setPickedOption(chosen.id);
      if (isCorrect) {
        setCorrectCount((c) => c + 1);
        setStreakCount((s) => s + 1);
      } else {
        setStreakCount(0);
        setWrongWords((prev) =>
          prev.some((w) => w.id === currentWord.id) ? prev : [...prev, currentWord]
        );
      }

      // 2. Defer SRS context persistence & audio slightly so the frame paints smoothly without jank
      speakChinese(currentWord.hanzi, { rate: 0.92 });
      window.setTimeout(() => {
        reviewWord(currentWord.id, isCorrect ? 2 : 0);
      }, 40);

      if (isCorrect && autoNextOnCorrect) {
        clearAutoTimer();
        autoNextTimerRef.current = window.setTimeout(() => {
          advanceNext();
        }, 1350);
      }
    },
    [currentWord, pickedOption, autoNextOnCorrect, advanceNext, reviewWord]
  );

  // Keyboard shortcuts for Multiple-Choice Quiz: 1-4 / A-D to pick, Enter/Space to advance
  useEffect(() => {
    if (subMode !== 'quiz' || finished || !quizQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;

      if (pickedOption) {
        if (e.key === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          advanceNext();
        }
        return;
      }

      const keyMap: Record<string, number> = {
        '1': 0, a: 0,
        '2': 1, b: 1,
        '3': 2, c: 2,
        '4': 3, d: 3,
      };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined && quizQuestion.options[idx]) {
        e.preventDefault();
        handlePickQuizOption(quizQuestion.options[idx]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [subMode, finished, quizQuestion, pickedOption, advanceNext, handlePickQuizOption]);

  if (queue.length === 0 && words.length < 2) {
    return (
      <div className="editorial-card" style={{ padding: '24px', textAlign: 'center' }}>
        Cần tối thiểu 2 từ vựng trong bộ lọc hiện tại để mở chế độ Trắc nghiệm & Gõ chữ.
      </div>
    );
  }

  const handleCheckTyping = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!currentWord) return;

    if (typingChecked) {
      advanceNext();
      return;
    }

    if (!typedInput.trim()) return;

    let ok = false;
    let note: string | undefined;

    if (typingMode === 'hanzi' || typingMode === 'dictation') {
      const targetNorm = normalizeHanzi(currentWord.hanzi);
      const userNorm = normalizeHanzi(typedInput);
      if (userNorm === targetNorm) {
        ok = true;
      } else if (typingMode === 'dictation') {
        const pyCheck = convertNumberedPinyinCheck(typedInput, currentWord);
        if (pyCheck.exactToneMatch) {
          ok = true;
          note = `Bạn đã gõ đúng Pinyin chuẩn! Chữ Hán tương ứng là “${currentWord.hanzi}”.`;
        }
      }
    } else {
      const pyCheck = convertNumberedPinyinCheck(typedInput, currentWord);
      ok = strictPinyinTones ? pyCheck.exactToneMatch : pyCheck.plainMatch;
      if (ok && !pyCheck.exactToneMatch) {
        note = `Đúng âm tiết! Hãy lưu ý dấu thanh chuẩn là “${currentWord.pinyin}”.`;
      }
    }

    setTypingChecked({ ok, note });
    triggerHaptic(ok ? 'success' : 'error');
    if (ok) {
      setCorrectCount((c) => c + 1);
      setStreakCount((s) => s + 1);
    } else {
      setStreakCount(0);
      setWrongWords((prev) =>
        prev.some((w) => w.id === currentWord.id) ? prev : [...prev, currentWord]
      );
    }

    speakChinese(currentWord.hanzi, { rate: 0.92 });
    window.setTimeout(() => {
      reviewWord(currentWord.id, ok ? (showHint ? 1 : 2) : 0);
    }, 40);
  };

  const insertToneChar = (ch: string) => {
    setTypedInput((prev) => prev + ch);
    inputRef.current?.focus();
  };

  const answeredCurrent = Boolean(pickedOption || typingChecked);
  const progressPct = Math.round(
    ((cursor + (finished || answeredCurrent ? 1 : 0)) / Math.max(1, queue.length)) * 100
  );

  return (
    <div ref={arenaRootRef} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Top Mode & Config Bar */}
      <div
        className="editorial-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className={`btn btn-sm ${subMode === 'quiz' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSubMode('quiz')}
          >
            <ListChecks size={14} /> Trắc nghiệm Từ vựng
          </button>
          <button
            type="button"
            className={`btn btn-sm ${subMode === 'typing' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSubMode('typing')}
          >
            <Keyboard size={14} /> Luyện gõ Chữ Hán & Pinyin
          </button>
          {scopeLabel && (
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
              · {scopeLabel} ({queue.length} từ)
            </span>
          )}
        </div>

        {/* Sub-options */}
        {subMode === 'quiz' ? (
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={autoNextOnCorrect}
                onChange={(e) => setAutoNextOnCorrect(e.target.checked)}
              />
              Tự chuyển câu khi đúng
            </label>
            <select
              className="select-filter"
              value={quizDirection}
              onChange={(e) => setQuizDirection(e.target.value as QuizDirection)}
            >
              <option value="mixed">Trộn thông minh 3 chiều</option>
              <option value="zh-to-vi">Nhìn Chữ Hán → Chọn Nghĩa Việt</option>
              <option value="vi-to-zh">Nhìn Nghĩa Việt → Chọn Chữ Hán</option>
              <option value="zh-to-pinyin">Nhìn Chữ Hán → Chọn Pinyin</option>
            </select>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              className="select-filter"
              value={typingMode}
              onChange={(e) => setTypingMode(e.target.value as TypingTargetMode)}
            >
              <option value="hanzi">Nhìn Nghĩa Việt → Gõ Chữ Hán (IME)</option>
              <option value="pinyin">Nhìn Chữ Hán → Gõ Pinyin</option>
              <option value="dictation">Nghe Chính tả → Gõ Chữ Hán / Pinyin</option>
            </select>
            {typingMode === 'pinyin' && (
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={strictPinyinTones}
                  onChange={(e) => setStrictPinyinTones(e.target.checked)}
                />
                Bắt buộc dấu/số thanh điệu
              </label>
            )}
          </div>
        )}
      </div>

      {/* Finished Summary Screen */}
      {finished ? (
        <div className="editorial-card quiz-question-stage" style={{ padding: '32px 28px', textAlign: 'center' }}>
          <div className="seal-stamp seal-stamp-filled" style={{ marginBottom: '10px' }}>
            HOÀN TẤT LƯỢT LUYỆN TẬP
          </div>
          <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: '26px' }}>
            Đạt {correctCount} / {queue.length} từ chính xác (
            {Math.round((correctCount / Math.max(1, queue.length)) * 100)}%)
          </h3>
          <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', fontSize: '14.5px' }}>
            Kết quả từng từ đã được cập nhật trực tiếp vào lịch ôn tập ngắt quãng SRS của bạn.
          </p>

          {wrongWords.length > 0 && (
            <div
              style={{
                maxWidth: '580px',
                margin: '0 auto 22px',
                padding: '14px 18px',
                borderRadius: '10px',
                background: 'var(--cinnabar-soft)',
                border: '1px solid var(--cinnabar-border)',
                textAlign: 'left',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--cinnabar)', marginBottom: '8px' }}>
                Các từ cần củng cố lại ({wrongWords.length} từ):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {wrongWords.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => speakChinese(w.hanzi)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border: '1px solid var(--cinnabar-border)',
                      background: '#fff',
                      cursor: 'pointer',
                      fontSize: '13px',
                    }}
                  >
                    <strong className="hanzi-sans">{w.hanzi}</strong> ({w.pinyin}) — {w.meaningVi}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {wrongWords.length > 0 && (
              <button className="btn btn-primary" onClick={() => restartDeck(wrongWords)}>
                <Sparkles size={15} /> Luyện lại riêng {wrongWords.length} từ sai
              </button>
            )}
            <button className="btn btn-outline" onClick={() => restartDeck()}>
              <RotateCcw size={15} /> Đảo đề làm lại ({latestWordsRef.current.length} từ)
            </button>
          </div>
        </div>
      ) : (
        currentWord && (
          <div className="editorial-card" style={{ padding: '24px 28px' }}>
            {/* Progress Header */}
            <div style={{ marginBottom: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  marginBottom: '6px',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <span>
                  Câu {cursor + 1} / {queue.length} · Bài {String(currentWord.lessonId).padStart(2, '0')}
                </span>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  {streakCount >= 2 && (
                    <span style={{ color: 'var(--amber)', fontWeight: 700 }}>
                      🔥 Chuỗi đúng: {streakCount}
                    </span>
                  )}
                  <span style={{ color: 'var(--jade)', fontWeight: 700 }}>
                    ✓ Đúng: {correctCount}
                  </span>
                  {wrongWords.length > 0 && (
                    <span style={{ color: 'var(--cinnabar)', fontWeight: 700 }}>
                      ✗ Sai: {wrongWords.length}
                    </span>
                  )}
                </div>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            {/* SUBMODE 1: MULTIPLE-CHOICE QUIZ */}
            {subMode === 'quiz' && quizQuestion && (
              <div key={`quiz-${currentWord.id}-${cursor}`}>
                <div data-gsap="quiz-prompt" style={{ textAlign: 'center', padding: '10px 0 20px' }}>
                  <div
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      marginBottom: '10px',
                    }}
                  >
                    {quizQuestion.direction === 'zh-to-vi' && 'Chọn nghĩa tiếng Việt đúng của từ sau:'}
                    {quizQuestion.direction === 'vi-to-zh' && 'Chọn Chữ Hán tương ứng với nghĩa sau:'}
                    {quizQuestion.direction === 'zh-to-pinyin' && 'Chọn phiên âm Pinyin & thanh điệu đúng:'}
                  </div>

                  {quizQuestion.direction === 'vi-to-zh' ? (
                    <div>
                      <div style={{ fontSize: '25px', fontWeight: 700, color: 'var(--text-ink)' }}>
                        “{currentWord.meaningVi}”
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Từ loại: {currentWord.pos} ({POS_LABELS[currentWord.pos]?.vi})
                        {currentWord.hanViet ? ` · Hán-Việt: ${currentWord.hanViet}` : ''}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'inline-flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <div
                        className="mizige-box hanzi-serif"
                        style={{
                          minWidth: currentWord.hanzi.length > 2 ? '136px' : '96px',
                          height: '96px',
                          padding: '0 18px',
                          fontSize: currentWord.hanzi.length > 3 ? '30px' : '44px',
                        }}
                      >
                        {currentWord.hanzi}
                      </div>
                      {quizQuestion.direction === 'zh-to-vi' && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => speakChinese(currentWord.hanzi)}
                        >
                          <Volume2 size={14} /> Nghe phát âm gợi ý
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* 4 Option Buttons with GPU Transitions & Explicit Right/Wrong Badges */}
                <div className="grid-2">
                  {quizQuestion.options.map((opt, idx) => {
                    const isPicked = pickedOption === opt.id;
                    const isRight = opt.id === currentWord.id;
                    const letter = String.fromCharCode(65 + idx);

                    let stateClass = '';
                    if (pickedOption) {
                      if (isRight) stateClass = 'is-correct';
                      else if (isPicked) stateClass = 'is-wrong';
                      else stateClass = 'is-dimmed';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(pickedOption)}
                        onClick={() => handlePickQuizOption(opt)}
                        className={`quiz-option-btn ${stateClass}`}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                          <span
                            className="font-mono"
                            style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '6px',
                              background:
                                pickedOption && isRight
                                  ? 'var(--jade)'
                                  : pickedOption && isPicked
                                  ? 'var(--cinnabar)'
                                  : 'var(--bg-elevated)',
                              color:
                                pickedOption && (isRight || isPicked)
                                  ? '#fff'
                                  : 'var(--text-ink)',
                              border: '1px solid var(--border-light)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12.5px',
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>

                          <div style={{ flex: 1 }}>
                            {quizQuestion.direction === 'zh-to-vi' && (
                              <div>
                                <div style={{ fontWeight: 600, fontSize: '15.5px', color: 'var(--text-ink)' }}>
                                  {opt.meaningVi}
                                </div>
                                {pickedOption && (
                                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                    <span className="hanzi-sans" style={{ fontWeight: 600 }}>{opt.hanzi}</span> ({opt.pinyin})
                                  </div>
                                )}
                              </div>
                            )}

                            {quizQuestion.direction === 'vi-to-zh' && (
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
                                <span className="hanzi-serif" style={{ fontSize: '24px' }}>
                                  {opt.hanzi}
                                </span>
                                {pickedOption && (
                                  <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                                    ({opt.pinyin} · {opt.meaningVi})
                                  </span>
                                )}
                              </div>
                            )}

                            {quizQuestion.direction === 'zh-to-pinyin' && (
                              <div>
                                <span className="font-mono" style={{ fontSize: '17px', fontWeight: 600 }}>
                                  {opt.pinyin}
                                </span>
                                {pickedOption && (
                                  <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                                    {opt.hanzi} — {opt.meaningVi}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Clear Inline Status Pill */}
                        {pickedOption && isRight && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px',
                              fontWeight: 700,
                              color: 'var(--jade)',
                              background: '#fff',
                              padding: '3px 9px',
                              borderRadius: '999px',
                              border: '1px solid var(--jade-border)',
                              flexShrink: 0,
                            }}
                          >
                            <CheckCircle2 size={14} /> {isPicked ? 'ĐÚNG' : 'ĐÁP ÁN'}
                          </span>
                        )}

                        {pickedOption && isPicked && !isRight && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '12px',
                              fontWeight: 700,
                              color: 'var(--cinnabar)',
                              background: '#fff',
                              padding: '3px 9px',
                              borderRadius: '999px',
                              border: '1px solid var(--cinnabar-border)',
                              flexShrink: 0,
                            }}
                          >
                            <XCircle size={14} /> SAI
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Clear Right / Wrong Notification Banner */}
                {pickedOption ? (
                  <div
                    className="quiz-feedback-banner"
                    role="status"
                    aria-live="polite"
                    style={{
                      marginTop: '18px',
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background:
                        pickedOption === currentWord.id
                          ? 'var(--jade-soft)'
                          : 'var(--cinnabar-soft)',
                      border: `1.5px solid ${
                        pickedOption === currentWord.id
                          ? 'var(--jade)'
                          : 'var(--cinnabar)'
                      }`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '14px',
                    }}
                  >
                    <div style={{ flex: '1 1 360px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontWeight: 700,
                          fontSize: '16.5px',
                          color:
                            pickedOption === currentWord.id
                              ? 'var(--jade)'
                              : 'var(--cinnabar)',
                          marginBottom: '6px',
                        }}
                      >
                        {pickedOption === currentWord.id ? (
                          <>
                            <CheckCircle2 size={20} /> Chính xác! Bạn trả lời đúng rồi (+10 XP)
                          </>
                        ) : (
                          <>
                            <XCircle size={20} /> Chưa đúng! Hãy ghi nhớ đáp án chuẩn bên dưới:
                          </>
                        )}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: '10px',
                          flexWrap: 'wrap',
                          marginBottom: '4px',
                        }}
                      >
                        <span className="hanzi-serif" style={{ fontSize: '24px', fontWeight: 700 }}>
                          {currentWord.hanzi}
                        </span>
                        <TonePinyin
                          pinyin={currentWord.pinyin}
                          tones={currentWord.tones}
                          size={16}
                        />
                        {currentWord.hanViet && (
                          <span
                            style={{
                              fontSize: '11.5px',
                              fontWeight: 700,
                              color: 'var(--cinnabar)',
                            }}
                          >
                            [{currentWord.hanViet}]
                          </span>
                        )}
                        <span style={{ fontWeight: 700, fontSize: '15px' }}>
                          — {currentWord.meaningVi}
                        </span>
                      </div>

                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Ví dụ: <span className="hanzi-sans" style={{ fontWeight: 600 }}>{currentWord.example.hanzi}</span> (
                        {currentWord.example.pinyin}) — {currentWord.example.meaningVi}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ background: '#fff' }}
                        onClick={() => speakChinese(currentWord.hanzi)}
                      >
                        <Volume2 size={14} /> Nghe lại
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${
                          pickedOption === currentWord.id ? 'btn-jade' : 'btn-primary'
                        }`}
                        onClick={advanceNext}
                        style={{ padding: '9px 16px', fontSize: '14px' }}
                      >
                        {cursor + 1 >= queue.length ? 'Xem kết quả' : 'Câu tiếp theo (Enter)'}
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      marginTop: '12px',
                      textAlign: 'center',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Mẹo nhanh: Bấm phím <code>A, B, C, D</code> (hoặc <code>1, 2, 3, 4</code>) để chọn đáp án · <code>Enter / Space</code> để sang câu tiếp
                  </div>
                )}
              </div>
            )}

            {/* SUBMODE 2: TYPING PRACTICE (HANZI / PINYIN / DICTATION) */}
            {subMode === 'typing' && (
              <form
                key={`typing-${currentWord.id}-${cursor}`}
                onSubmit={handleCheckTyping}
                className="quiz-question-stage"
                style={{ maxWidth: '580px', margin: '0 auto' }}
              >
                <div style={{ textAlign: 'center', marginBottom: '18px' }}>
                  {typingMode === 'hanzi' && (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          marginBottom: '6px',
                        }}
                      >
                        Hãy chuyển bộ gõ sang Tiếng Trung (Pinyin IME) và gõ Chữ Hán cho từ:
                      </div>
                      <div style={{ fontSize: '26px', fontWeight: 700 }}>
                        {currentWord.meaningVi}
                      </div>
                      <div
                        style={{
                          fontSize: '13px',
                          color: 'var(--text-secondary)',
                          marginTop: '4px',
                        }}
                      >
                        Từ loại: {currentWord.pos} ({POS_LABELS[currentWord.pos]?.vi})
                        {currentWord.hanViet ? ` · Hán-Việt: ${currentWord.hanViet}` : ''}
                      </div>
                      {showHint && (
                        <div style={{ marginTop: '8px' }}>
                          <span
                            style={{
                              fontSize: '13px',
                              color: 'var(--cinnabar)',
                              fontWeight: 600,
                            }}
                          >
                            Gợi ý Pinyin:{' '}
                          </span>
                          <TonePinyin
                            pinyin={currentWord.pinyin}
                            tones={currentWord.tones}
                            size={16}
                          />
                          <span
                            className="hanzi-serif"
                            style={{
                              marginLeft: '10px',
                              fontSize: '18px',
                              color: 'var(--text-muted)',
                            }}
                          >
                            (Chữ đầu: {Array.from(currentWord.hanzi)[0]}…)
                          </span>
                        </div>
                      )}
                    </>
                  )}

                  {typingMode === 'pinyin' && (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          marginBottom: '10px',
                        }}
                      >
                        Gõ phiên âm Pinyin cho chữ Hán bên dưới (ví dụ: <code>ni hao</code>,{' '}
                        <code>ni3 hao3</code> hoặc <code>nǐ hǎo</code>):
                      </div>
                      <div
                        className="mizige-box hanzi-serif"
                        style={{
                          minWidth: currentWord.hanzi.length > 2 ? '136px' : '96px',
                          height: '96px',
                          padding: '0 18px',
                          fontSize: currentWord.hanzi.length > 3 ? '30px' : '44px',
                        }}
                      >
                        {currentWord.hanzi}
                      </div>
                      <div
                        style={{
                          fontSize: '14.5px',
                          color: 'var(--text-secondary)',
                          marginTop: '8px',
                        }}
                      >
                        Nghĩa: <strong>{currentWord.meaningVi}</strong>
                      </div>
                    </>
                  )}

                  {typingMode === 'dictation' && (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          marginBottom: '10px',
                        }}
                      >
                        Nghe âm thanh tiếng Trung và gõ lại Chữ Hán (hoặc Pinyin chuẩn thanh điệu):
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          gap: '10px',
                          marginBottom: '8px',
                        }}
                      >
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => speakChinese(currentWord.hanzi, { rate: 0.9 })}
                        >
                          <Volume2 size={17} /> Nghe lại (1.0x)
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => speakChinese(currentWord.hanzi, { rate: 0.62 })}
                        >
                          <Volume2 size={16} /> Nghe chậm (0.65x)
                        </button>
                      </div>
                      {showHint && (
                        <div
                          style={{
                            fontSize: '14px',
                            color: 'var(--cinnabar)',
                            fontWeight: 600,
                          }}
                        >
                          Gợi ý nghĩa: “{currentWord.meaningVi}” ({currentWord.pos})
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Quick Tone Diacritic Picker when typing Pinyin */}
                {typingMode === 'pinyin' && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '4px',
                      justifyContent: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    {TONE_VOWELS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => insertToneChar(v)}
                        className="font-mono"
                        style={{
                          padding: '3px 7px',
                          borderRadius: '4px',
                          border: '1px solid var(--border-strong)',
                          background: 'var(--bg-elevated)',
                          cursor: 'pointer',
                          fontSize: '13px',
                        }}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input Row */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    ref={inputRef}
                    type="text"
                    value={typedInput}
                    readOnly={Boolean(typingChecked)}
                    onChange={(e) => setTypedInput(e.target.value)}
                    placeholder={
                      typingMode === 'hanzi'
                        ? 'Gõ chữ Hán vào đây (ví dụ: 你好)...'
                        : typingMode === 'pinyin'
                        ? 'Gõ Pinyin vào đây (ví dụ: ni3 hao3 hoặc nǐ hǎo)...'
                        : 'Gõ chữ Hán hoặc Pinyin có thanh điệu...'
                    }
                    className={typingMode === 'pinyin' ? 'font-mono' : 'hanzi-sans'}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      fontSize: typingMode === 'pinyin' ? '16px' : '20px',
                      fontWeight: 600,
                      borderRadius: '8px',
                      border: `2px solid ${
                        typingChecked
                          ? typingChecked.ok
                            ? 'var(--jade)'
                            : 'var(--cinnabar)'
                          : 'var(--border-strong)'
                      }`,
                      background: 'var(--bg-elevated)',
                    }}
                  />

                  {!typingChecked && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setShowHint(true);
                        speakChinese(currentWord.hanzi, { rate: 0.85 });
                      }}
                      title="Xem gợi ý & nghe âm"
                    >
                      <Eye size={15} /> Gợi ý
                    </button>
                  )}

                  <button type="submit" className="btn btn-primary">
                    {typingChecked ? (
                      cursor + 1 >= queue.length ? 'Tổng kết →' : 'Tiếp theo (Enter) →'
                    ) : (
                      <>
                        <HelpCircle size={15} /> Kiểm tra
                      </>
                    )}
                  </button>
                </div>

                {/* Feedback Box */}
                {typingChecked && (
                  <div
                    className="quiz-feedback-banner"
                    role="status"
                    aria-live="polite"
                    style={{
                      marginTop: '16px',
                      padding: '15px 18px',
                      borderRadius: '10px',
                      background: typingChecked.ok ? 'var(--jade-soft)' : 'var(--cinnabar-soft)',
                      border: `1.5px solid ${
                        typingChecked.ok ? 'var(--jade)' : 'var(--cinnabar)'
                      }`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontWeight: 700,
                        fontSize: '15.5px',
                        color: typingChecked.ok ? 'var(--jade)' : 'var(--cinnabar)',
                        marginBottom: '6px',
                      }}
                    >
                      {typingChecked.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                      {typingChecked.ok
                        ? 'Chính xác! Bạn đã gõ đúng từ này (+10 XP)'
                        : 'Chưa khớp! Hãy đối chiếu đáp án chuẩn:'}
                    </div>

                    {typingChecked.note && (
                      <div style={{ fontSize: '13px', color: 'var(--text-ink)', marginBottom: '6px' }}>
                        💡 {typingChecked.note}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '12px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span className="hanzi-serif" style={{ fontSize: '28px', fontWeight: 700 }}>
                        {currentWord.hanzi}
                      </span>
                      <TonePinyin
                        pinyin={currentWord.pinyin}
                        tones={currentWord.tones}
                        size={17}
                      />
                      <span style={{ fontWeight: 600, fontSize: '15px' }}>
                        — {currentWord.meaningVi}
                      </span>
                    </div>

                    <div
                      style={{
                        marginTop: '6px',
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Câu mẫu: <span className="hanzi-sans">{currentWord.example.hanzi}</span> (
                      {currentWord.example.meaningVi})
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        )
      )}
    </div>
  );
};
