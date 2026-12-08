import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Headphones,
  Keyboard,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import { ALL_LESSONS, ALL_VOCABULARY } from '../data/curriculumIndex';
import { LessonExercise, VocabItem } from '../types/curriculum';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { VocabPracticeArena } from '../components/VocabPracticeArena';
import { SrsFlashcardDeck } from '../components/SrsFlashcardDeck';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

type PracticeMode = 'srs' | 'vocab-quiz-typing' | 'listening' | 'sentence' | 'mock-exam';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const PracticeHubPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialLessonParam = searchParams.get('lesson');

  const { state, reviewWord } = useLearning();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<PracticeMode>('srs');

  useGsapPageReveal(pageRef, [mode]);

  // SRS Deck Controls
  const [deckSource, setDeckSource] = useState<'due' | 'bookmarked' | 'all' | number>(
    initialLessonParam ? Number(initialLessonParam) : 'due'
  );
  const [deckRefreshTick, setDeckRefreshTick] = useState(0);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  // Listening Mode Controls
  const [vocabPracticeLesson, setVocabPracticeLesson] = useState<number | 'all'>(
    initialLessonParam ? Number(initialLessonParam) : 'all'
  );
  const [listenLesson, setListenLesson] = useState<number | 'all'>('all');
  const [listenRound, setListenRound] = useState(0);
  const [listenChosenId, setListenChosenId] = useState<string | null>(null);
  const [listenScore, setListenScore] = useState({ right: 0, total: 0 });

  // Sentence Builder Controls
  const [sentenceSeed, setSentenceSeed] = useState(0);

  // Mock Exam Controls
  const [examUnit, setExamUnit] = useState<number | 'all'>('all');
  const [examSeed, setExamSeed] = useState(0);
  const [examSecondsLeft, setExamSecondsLeft] = useState(15 * 60);
  const [examRunning, setExamRunning] = useState(false);
  const [examFinalPct, setExamFinalPct] = useState<number | null>(null);

  // Build stable session SRS Deck (rebuilds when deckSource or explicit refresh changes, not mid-card flip)
  const srsDeck: VocabItem[] = useMemo(() => {
    const now = Date.now();
    if (typeof deckSource === 'number') {
      return ALL_VOCABULARY.filter((w) => w.lessonId === deckSource);
    }
    if (deckSource === 'bookmarked') {
      return ALL_VOCABULARY.filter((w) => state.words[w.id]?.bookmarked);
    }
    if (deckSource === 'due') {
      const due = ALL_VOCABULARY.filter((w) => {
        const p = state.words[w.id];
        return p && p.nextReviewAt <= now;
      });
      if (due.length > 0) return due;
      return ALL_VOCABULARY.filter((w) => !state.words[w.id]).slice(0, 20);
    }
    return ALL_VOCABULARY;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckSource, deckRefreshTick]);

  // Listening Question Generator
  const listeningQuestion = useMemo(() => {
    const pool =
      listenLesson === 'all'
        ? ALL_VOCABULARY
        : ALL_VOCABULARY.filter((w) => w.lessonId === listenLesson);
    const safePool = pool.length >= 4 ? pool : ALL_VOCABULARY;
    const shuffled = shuffleArray(safePool);
    const target = shuffled[0];
    const options = shuffleArray(shuffled.slice(0, 4));
    return { target, options };
  }, [listenLesson, listenRound]);

  // Sentence Order Drill Pool
  const sentenceExercises: LessonExercise[] = useMemo(() => {
    const allOrder = ALL_LESSONS.flatMap((l) => [
      ...l.exercises.filter((e) => e.type === 'sentence-order'),
      ...l.grammarPoints.flatMap((g) => g.miniExercises.filter((e) => e.type === 'sentence-order')),
    ]);
    return shuffleArray(allOrder).slice(0, 8);
  }, [sentenceSeed]);

  // Mock Exam Pool (15 questions across lessons)
  const mockExamQuestions: LessonExercise[] = useMemo(() => {
    const targetLessons =
      examUnit === 'all' ? ALL_LESSONS : ALL_LESSONS.filter((l) => l.unitId === examUnit);
    const pool = targetLessons.flatMap((l) => [
      ...l.exercises,
      ...l.grammarPoints.flatMap((g) => g.miniExercises),
    ]);
    return shuffleArray(pool).slice(0, 15);
  }, [examUnit, examSeed]);

  useEffect(() => {
    if (!examRunning) return;
    const timer = setInterval(() => {
      setExamSecondsLeft((s) => {
        if (s <= 1) {
          setExamRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examRunning]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div ref={pageRef} className="page-container">
      {/* Header */}
      <div style={{ marginBottom: '22px' }}>
        <span className="seal-stamp" style={{ marginBottom: '6px' }}>
          TRUNG TÂM ÔN LUYỆN ĐA GIÁC QUAN · 练习中心
        </span>
        <h1 className="font-display" style={{ margin: '4px 0 6px', fontSize: '30px' }}>
          Flashcard Lặp Lại Ngắt Quãng (SM-2) & Luyện Đề HSK 1
        </h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14.5px' }}>
          Kết hợp thuật toán ghi nhớ dài hạn SM-2, luyện nghe nhận diện chữ Hán, ghép câu ngữ pháp và thi thử bấm giờ theo từng chặng.
        </p>
      </div>

      {/* 4 Mode Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <button
          className={`btn ${mode === 'srs' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('srs')}
        >
          <Sparkles size={15} /> 1. Flashcard SRS
        </button>
        <button
          className={`btn ${mode === 'vocab-quiz-typing' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('vocab-quiz-typing')}
        >
          <Keyboard size={15} /> 2. Trắc nghiệm & Gõ chữ Từ vựng
        </button>
        <button
          className={`btn ${mode === 'listening' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('listening')}
        >
          <Headphones size={15} /> 3. Luyện Nghe Âm - Chữ
        </button>
        <button
          className={`btn ${mode === 'sentence' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setMode('sentence')}
        >
          <Layers size={15} /> 4. Ghép Câu Ngữ Pháp
        </button>
        <button
          className={`btn ${mode === 'mock-exam' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => {
            setMode('mock-exam');
            setExamSecondsLeft(15 * 60);
            setExamRunning(true);
            setExamFinalPct(null);
          }}
        >
          <Award size={15} /> 5. Thi Thử Bấm Giờ
        </button>
      </div>

      {/* MODE: VOCAB MULTIPLE-CHOICE & TYPING */}
      {mode === 'vocab-quiz-typing' && (
        <div>
          <div
            className="editorial-card"
            style={{
              padding: '14px 20px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 700, fontSize: '13.5px' }}>Chọn phạm vi từ vựng:</span>
              <select
                className="select-filter"
                value={vocabPracticeLesson}
                onChange={(e) =>
                  setVocabPracticeLesson(
                    e.target.value === 'all' ? 'all' : Number(e.target.value)
                  )
                }
              >
                <option value="all">Toàn bộ {ALL_VOCABULARY.length} từ New HSK 1</option>
                {ALL_LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Riêng Bài {String(l.id).padStart(2, '0')}: {l.titleZh} ({l.vocabulary.length} từ)
                  </option>
                ))}
              </select>
            </div>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              Hỗ trợ cả Trắc nghiệm 3 chiều lẫn Gõ chữ Hán (IME) / Gõ Pinyin / Nghe chính tả
            </span>
          </div>

          <VocabPracticeArena
            words={
              vocabPracticeLesson === 'all'
                ? ALL_VOCABULARY
                : ALL_VOCABULARY.filter((w) => w.lessonId === vocabPracticeLesson)
            }
            initialMode="quiz"
            deckKey={`practice-${vocabPracticeLesson}`}
            scopeLabel={
              vocabPracticeLesson === 'all'
                ? 'Toàn bộ sách New HSK 1'
                : `Bài ${String(vocabPracticeLesson).padStart(2, '0')}`
            }
          />
        </div>
      )}

      {/* MODE 1: SRS FLASHCARDS */}
      {mode === 'srs' && (
        <div>
          {/* Deck Selector Bar */}
          <div
            className="editorial-card"
            style={{
              padding: '14px 20px',
              marginBottom: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 700, fontSize: '13.5px' }}>Bộ thẻ ôn tập:</span>
              <select
                className="select-filter"
                value={String(deckSource)}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'due' || val === 'bookmarked' || val === 'all') {
                    setDeckSource(val);
                  } else {
                    setDeckSource(Number(val));
                  }
                }}
              >
                <option value="due">Thẻ đến hạn SRS hôm nay + Từ mới gợi ý</option>
                <option value="bookmarked">Sổ từ khó đã đánh dấu ⭐</option>
                <option value="all">Toàn bộ {ALL_VOCABULARY.length} từ giáo trình</option>
                {ALL_LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Riêng Bài {String(l.id).padStart(2, '0')}: {l.titleZh} ({l.vocabulary.length} từ)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Thẻ trong bộ: <strong>{srsDeck.length}</strong> · Đã ôn phiên này:{' '}
                <strong style={{ color: 'var(--jade)' }}>{sessionReviewed}</strong>
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setDeckRefreshTick((t) => t + 1)}
                title="Làm mới bộ thẻ"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          <SrsFlashcardDeck
            deck={srsDeck}
            onReviewedCountChange={setSessionReviewed}
            onEmptyFallback={() => setDeckSource('all')}
          />
        </div>
      )}

      {/* MODE 2: LISTENING REFLEX */}
      {mode === 'listening' && listeningQuestion.target && (
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div
            className="editorial-card"
            style={{
              padding: '16px 20px',
              marginBottom: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <select
              className="select-filter"
              value={listenLesson}
              onChange={(e) => {
                setListenLesson(e.target.value === 'all' ? 'all' : Number(e.target.value));
                setListenChosenId(null);
                setListenRound((r) => r + 1);
              }}
            >
              <option value="all">Nghe ngẫu nhiên toàn bộ 15 bài</option>
              {ALL_LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  Riêng Bài {String(l.id).padStart(2, '0')}: {l.titleZh}
                </option>
              ))}
            </select>

            <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--jade)' }}>
              Điểm phản xạ nghe: {listenScore.right} / {listenScore.total}
            </div>
          </div>

          <div className="editorial-card" style={{ padding: '28px', textAlign: 'center' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Nhấn nút loa bên dưới để nghe âm tiếng Trung và chọn đúng từ tương ứng:
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '24px' }}>
              <button
                className="btn btn-primary"
                onClick={() => speakChinese(listeningQuestion.target.hanzi, { rate: 0.9 })}
              >
                <Volume2 size={18} /> Phát âm (1.0x)
              </button>
              <button
                className="btn btn-outline"
                onClick={() => speakChinese(listeningQuestion.target.hanzi, { rate: 0.62 })}
              >
                <Volume2 size={16} /> Nghe chậm (0.65x)
              </button>
            </div>

            <div className="grid-2" style={{ textAlign: 'left' }}>
              {listeningQuestion.options.map((opt) => {
                const isRight = opt.id === listeningQuestion.target.id;
                const isPicked = listenChosenId === opt.id;
                let border = 'var(--border-strong)';
                let bg = 'var(--bg-paper)';
                if (listenChosenId) {
                  if (isRight) {
                    border = 'var(--jade)';
                    bg = 'var(--jade-soft)';
                  } else if (isPicked) {
                    border = 'var(--cinnabar)';
                    bg = 'var(--cinnabar-soft)';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    disabled={Boolean(listenChosenId)}
                    onClick={() => {
                      setListenChosenId(opt.id);
                      const ok = opt.id === listeningQuestion.target.id;
                      setListenScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
                      if (ok) reviewWord(opt.id, 2);
                    }}
                    style={{
                      padding: '16px',
                      borderRadius: '10px',
                      border: `1.5px solid ${border}`,
                      background: bg,
                      cursor: listenChosenId ? 'default' : 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div className="hanzi-serif" style={{ fontSize: '26px', marginBottom: '4px' }}>
                      {opt.hanzi}
                    </div>
                    {listenChosenId && (
                      <div>
                        <TonePinyin pinyin={opt.pinyin} size={13} />
                        <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          {opt.meaningVi}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {listenChosenId && (
              <div style={{ marginTop: '20px' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setListenChosenId(null);
                    setListenRound((r) => r + 1);
                  }}
                >
                  Câu nghe tiếp theo →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: SENTENCE BUILDER */}
      {mode === 'sentence' && (
        <div>
          <div
            className="editorial-card"
            style={{
              padding: '16px 20px',
              marginBottom: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px' }}>
                Luyện sắp xếp trật tự câu chuẩn Ngữ pháp Tiếng Trung (8 câu ngẫu nhiên)
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Rèn phản xạ đặt Thời gian, Nơi chốn, Phó từ và Trợ từ đúng vị trí.
              </div>
            </div>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setSentenceSeed((s) => s + 1)}
            >
              <Shuffle size={14} /> Đổi bộ 8 câu khác
            </button>
          </div>

          <ExerciseRunner key={`sent-${sentenceSeed}`} exercises={sentenceExercises} />
        </div>
      )}

      {/* MODE 4: MOCK EXAM */}
      {mode === 'mock-exam' && (
        <div>
          <div
            className="editorial-card"
            style={{
              padding: '18px 22px',
              marginBottom: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              background: 'var(--bg-ink)',
              color: '#faf7f2',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="seal-stamp seal-stamp-filled">THI THỬ HSK 1</span>
              <select
                className="select-filter"
                value={examUnit}
                onChange={(e) => {
                  setExamUnit(e.target.value === 'all' ? 'all' : Number(e.target.value));
                  setExamSeed((s) => s + 1);
                  setExamSecondsLeft(15 * 60);
                  setExamRunning(true);
                  setExamFinalPct(null);
                }}
              >
                <option value="all">Đề tổng hợp toàn chương trình (Bài 1–15)</option>
                <option value={1}>Đề kiểm tra Chặng 1 (Bài 1–3)</option>
                <option value={2}>Đề kiểm tra Chặng 2 (Bài 4–6)</option>
                <option value={3}>Đề kiểm tra Chặng 3 (Bài 7–9)</option>
                <option value={4}>Đề kiểm tra Chặng 4 (Bài 10–12)</option>
                <option value={5}>Đề kiểm tra Chặng 5 (Bài 13–15)</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '18px', fontWeight: 700 }}>
                <Clock size={17} color="#f59e0b" />
                {formatTimer(examSecondsLeft)}
              </div>
              <button
                className="btn btn-outline btn-sm"
                style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
                onClick={() => {
                  setExamSeed((s) => s + 1);
                  setExamSecondsLeft(15 * 60);
                  setExamRunning(true);
                  setExamFinalPct(null);
                }}
              >
                <RotateCcw size={14} /> Tạo đề mới
              </button>
            </div>
          </div>

          {examFinalPct !== null && (
            <div
              className="editorial-card"
              style={{
                padding: '20px 24px',
                marginBottom: '20px',
                borderColor: examFinalPct >= 70 ? 'var(--jade)' : 'var(--cinnabar)',
                background: examFinalPct >= 70 ? 'var(--jade-soft)' : 'var(--cinnabar-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '18px' }}>
                {examFinalPct >= 70 ? <CheckCircle2 color="var(--jade)" /> : <Zap color="var(--cinnabar)" />}
                Điểm bài thi của bạn: {examFinalPct}% —{' '}
                {examFinalPct >= 85
                  ? 'Xuất sắc! Bạn đã nắm rất chắc kiến thức HSK 1 (3.0).'
                  : examFinalPct >= 60
                  ? 'Đạt yêu cầu! Hãy xem lại giải thích các câu sai bên dưới.'
                  : 'Cần củng cố thêm từ vựng và công thức ngữ pháp ở các bài tương ứng.'}
              </div>
            </div>
          )}

          <ExerciseRunner
            key={`exam-${examUnit}-${examSeed}`}
            exercises={mockExamQuestions}
            onCompleteScore={(pct) => {
              setExamRunning(false);
              setExamFinalPct(pct);
            }}
          />
        </div>
      )}
    </div>
  );
};
