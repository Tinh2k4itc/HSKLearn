import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Gift,
  GraduationCap,
  Keyboard,
  Layers,
  ListChecks,
  MessageSquare,
  Mic,
  Pencil,
  Play,
  Sparkles,
  Square,
  Target,
  Users,
  Volume2,
} from 'lucide-react';
import { ALL_LESSONS, getLessonById } from '../data/curriculumIndex';
import { POS_LABELS, TEXTBOOK_CHARACTERS } from '../data/foundationData';
import { VocabItem } from '../types/curriculum';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { MizigeCanvasModal } from '../components/MizigeCanvasModal';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { PronunciationCoach } from '../components/PronunciationCoach';
import { VocabPracticeArena } from '../components/VocabPracticeArena';
import { speakChinese, speakDialogueSequence, stopChineseSpeech } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

type StudioStep = 'overview' | 'vocab' | 'dialogue' | 'grammar' | 'practice';

export const LessonStudioPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const numericId = Number(lessonId) || 1;
  const lesson = getLessonById(numericId) ?? ALL_LESSONS[0];

  const {
    state,
    toggleWordMasteredQuick,
    toggleWordBookmark,
    toggleGrammarState,
    markLessonStepDone,
    recordLessonQuizScore,
  } = useLearning();

  const [activeStep, setActiveStep] = useState<StudioStep>('overview');
  const [inspectWord, setInspectWord] = useState<VocabItem | null>(null);

  // Vocab tab controls
  const [vocabSubView, setVocabSubView] = useState<'cards' | 'quiz' | 'typing'>('cards');
  const [vocabFilter, setVocabFilter] = useState<'all' | 1 | 2 | 3 | 'special'>('all');
  const [hidePinyinVocab, setHidePinyinVocab] = useState(false);
  const [hideMeaningVocab, setHideMeaningVocab] = useState(false);

  // Dialogue tab controls
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [showDialoguePinyin, setShowDialoguePinyin] = useState(true);
  const [showDialogueVi, setShowDialogueVi] = useState(true);
  const [dialogueRate, setDialogueRate] = useState<0.9 | 0.68>(0.9);
  const [roleplaySpeaker, setRoleplaySpeaker] = useState<string>('none');
  const [revealedLines, setRevealedLines] = useState<Record<number, boolean>>({});
  const [micOpenLines, setMicOpenLines] = useState<Record<number, boolean>>({});
  const [speakingLineIdx, setSpeakingLineIdx] = useState<number | null>(null);
  const stopSequenceRef = useRef<(() => void) | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  useGsapPageReveal(workspaceRef, [lesson?.id, activeStep, dialogueIdx, vocabSubView]);

  useEffect(() => {
    setActiveStep('overview');
    setVocabSubView('cards');
    setVocabFilter('all');
    setDialogueIdx(0);
    setRoleplaySpeaker('none');
    setRevealedLines({});
    stopChineseSpeech();
    setSpeakingLineIdx(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson?.id]);

  useEffect(() => {
    return () => {
      stopSequenceRef.current?.();
      stopChineseSpeech();
    };
  }, []);

  const currentDialogue = lesson?.dialogues[dialogueIdx] ?? lesson?.dialogues[0];

  const filteredVocab = useMemo(() => {
    if (!lesson) return [];
    if (vocabFilter === 'all') return lesson.vocabulary;
    if (vocabFilter === 'special') {
      return lesson.vocabulary.filter((w) => w.isProperNoun || w.isExtra);
    }
    return lesson.vocabulary.filter((w) => w.dialogueIndex === vocabFilter);
  }, [lesson, vocabFilter]);

  const dialogueSpeakers = useMemo(() => {
    if (!currentDialogue) return [];
    const seen = new Map<string, string>();
    currentDialogue.lines.forEach((l) => {
      if (!seen.has(l.speakerId)) {
        seen.set(l.speakerId, `${l.speakerVi} (${l.speakerZh})`);
      }
    });
    return Array.from(seen.entries());
  }, [currentDialogue]);

  if (!lesson) {
    return (
      <div className="page-container">
        <p>Không tìm thấy bài học.</p>
        <Link to="/" className="btn btn-primary">
          Quay về lộ trình
        </Link>
      </div>
    );
  }

  const lessonProgress = state.lessons[lesson.id];
  const completedSteps = lessonProgress?.completedSteps ?? [];

  const handlePlayWholeDialogue = () => {
    if (!currentDialogue) return;
    if (speakingLineIdx !== null) {
      stopSequenceRef.current?.();
      stopChineseSpeech();
      setSpeakingLineIdx(null);
      return;
    }

    const cancel = speakDialogueSequence(
      currentDialogue.lines.map((l) => l.hanzi),
      {
        rate: dialogueRate,
        onLineStart: (idx) => setSpeakingLineIdx(idx),
        onFinish: () => setSpeakingLineIdx(null),
      }
    );
    stopSequenceRef.current = cancel;
  };

  const goNextStep = (current: StudioStep, next: StudioStep) => {
    markLessonStepDone(lesson.id, current);
    setActiveStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevLesson = getLessonById(lesson.id - 1);
  const nextLesson = getLessonById(lesson.id + 1);

  const stepsMeta: { key: StudioStep; label: string; count?: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: '1. Mục tiêu & Khởi động', icon: <Target size={15} /> },
    {
      key: 'vocab',
      label: '2. Từ vựng Mễ tự cách',
      count: `${lesson.vocabulary.length}`,
      icon: <BookOpen size={15} />,
    },
    {
      key: 'dialogue',
      label: '3. Bài khoá Tình huống',
      count: `${lesson.dialogues.length}`,
      icon: <MessageSquare size={15} />,
    },
    {
      key: 'grammar',
      label: '4. Lớp học Tiểu Ngữ',
      count: `${lesson.grammarPoints.length}`,
      icon: <GraduationCap size={15} />,
    },
    {
      key: 'practice',
      label: '5. Bài tập & Tổng kết',
      count: `${lesson.exercises.length}`,
      icon: <Layers size={15} />,
    },
  ];

  return (
    <div className="page-container">
      {/* Top Lesson Navigation Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Link to="/courses/new-hsk-1" className="btn btn-outline btn-sm">
            <ArrowLeft size={14} /> Mục lục sách New HSK 1
          </Link>
          <span style={{ color: 'var(--border-strong)' }}>/</span>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Chặng {lesson.unitId} · Trang sách {String(lesson.bookPageStart).padStart(3, '0')}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {prevLesson && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => navigate(`/lesson/${prevLesson.id}`)}
            >
              ← Bài {prevLesson.id}
            </button>
          )}
          <select
            className="select-filter"
            value={lesson.id}
            onChange={(e) => navigate(`/lesson/${Number(e.target.value)}`)}
            aria-label="Chọn nhanh bài học"
          >
            {ALL_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                Bài {String(l.id).padStart(2, '0')}: {l.titleZh} — {l.titleVi}
              </option>
            ))}
          </select>
          {nextLesson && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => navigate(`/lesson/${nextLesson.id}`)}
            >
              Bài {nextLesson.id} →
            </button>
          )}
        </div>
      </div>

      <div className="studio-layout">
        {/* Left Sticky Sidebar */}
        <aside className="studio-sidebar">
          <div className="editorial-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="seal-stamp seal-stamp-filled">
                BÀI {String(lesson.id).padStart(2, '0')}
              </span>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => speakChinese(lesson.titleZh)}
                title="Nghe tiêu đề"
              >
                <Volume2 size={15} />
              </button>
            </div>

            <h1 className="hanzi-serif" style={{ margin: '0 0 2px', fontSize: '26px', lineHeight: 1.2 }}>
              {lesson.titleZh}
            </h1>
            <div style={{ marginBottom: '6px' }}>
              <TonePinyin pinyin={lesson.titlePinyin} size={13} />
            </div>
            <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '14px' }}>
              {lesson.titleVi}
            </div>

            {/* 5 Steps Spine */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
              {stepsMeta.map((st) => {
                const done = completedSteps.includes(st.key);
                const isActive = activeStep === st.key;
                return (
                  <button
                    key={st.key}
                    onClick={() => {
                      stopSequenceRef.current?.();
                      stopChineseSpeech();
                      setSpeakingLineIdx(null);
                      setActiveStep(st.key);
                    }}
                    className={`step-nav-btn ${isActive ? 'active' : ''}`}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      {done ? <CheckCircle2 size={15} color="var(--jade)" /> : st.icon}
                      <span>{st.label}</span>
                    </span>
                    {st.count && (
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '11.5px',
                          padding: '1px 6px',
                          borderRadius: '999px',
                          background: isActive ? '#fff' : 'var(--bg-subtle)',
                        }}
                      >
                        {st.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                to={`/practice?lesson=${lesson.id}`}
                className="btn btn-jade btn-sm"
                style={{ width: '100%' }}
              >
                <Sparkles size={14} /> Flashcard riêng Bài {lesson.id}
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Studio Main Workspace */}
        <div ref={workspaceRef}>
          {/* STEP 1: OVERVIEW & WARMUP */}
          {activeStep === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="editorial-card" style={{ padding: '24px 28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span className="seal-stamp">MỤC TIÊU · 目标</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {lesson.themeTagVi} · Khoảng {lesson.estimatedMinutes} phút học sâu
                  </span>
                </div>
                <h2 className="font-display" style={{ margin: '0 0 10px', fontSize: '24px' }}>
                  Trọng tâm cần đạt sau Bài {lesson.id}
                </h2>
                <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)' }}>
                  {lesson.summaryVi}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {lesson.objectivesVi.map((obj, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        background: 'var(--bg-paper)',
                        border: '1px solid var(--border-light)',
                      }}
                    >
                      <CheckCircle2
                        size={17}
                        color="var(--cinnabar)"
                        style={{ marginTop: '2px', flexShrink: 0 }}
                      />
                      <span style={{ fontSize: '14.5px', fontWeight: 500 }}>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warmup / Tongue Twister */}
              {lesson.warmup && (
                <div className="editorial-card" style={{ padding: '24px 28px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '10px',
                      marginBottom: '12px',
                    }}
                  >
                    <div>
                      <span className="seal-stamp" style={{ marginBottom: '6px' }}>
                        {lesson.warmup.type === 'tongue-twister'
                          ? 'CÙNG ĐỌC BÀI VÈ · 跟读绕口令'
                          : 'KHỞI ĐỘNG · 热身'}
                      </span>
                      <h3 className="font-display" style={{ margin: '4px 0 0', fontSize: '20px' }}>
                        {lesson.warmup.titleVi}
                      </h3>
                    </div>

                    {lesson.warmup.contentZh && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => speakChinese(lesson.warmup!.contentZh!, { rate: 0.88 })}
                        >
                          <Volume2 size={14} /> Đọc tốc độ chuẩn
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => speakChinese(lesson.warmup!.contentZh!, { rate: 0.6 })}
                        >
                          <Volume2 size={14} /> Đọc chậm luyện âm
                        </button>
                      </div>
                    )}
                  </div>

                  {lesson.warmup.subtitleVi && (
                    <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                      {lesson.warmup.subtitleVi}
                    </p>
                  )}

                  {lesson.warmup.contentZh && (
                    <div
                      style={{
                        padding: '18px 20px',
                        borderRadius: '10px',
                        background: 'var(--bg-paper)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      <div
                        className="hanzi-serif"
                        style={{ fontSize: '24px', lineHeight: 1.5, whiteSpace: 'pre-line' }}
                      >
                        {lesson.warmup.contentZh}
                      </div>
                      {lesson.warmup.contentPinyin && (
                        <div style={{ marginTop: '6px', whiteSpace: 'pre-line' }}>
                          <TonePinyin pinyin={lesson.warmup.contentPinyin} size={15} />
                        </div>
                      )}
                      {lesson.warmup.contentVi && (
                        <div
                          style={{
                            marginTop: '10px',
                            fontSize: '14px',
                            color: 'var(--text-secondary)',
                            whiteSpace: 'pre-line',
                          }}
                        >
                          {lesson.warmup.contentVi}
                        </div>
                      )}
                      <div style={{ marginTop: '14px' }}>
                        <PronunciationCoach
                          targetHanzi={lesson.warmup.contentZh}
                          targetPinyin={lesson.warmup.contentPinyin}
                          lessonId={lesson.id}
                        />
                      </div>
                    </div>
                  )}

                  {lesson.warmup.items && lesson.warmup.items.length > 0 && (
                    <div className="grid-2" style={{ marginTop: '12px' }}>
                      {lesson.warmup.items.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => speakChinese(item.zh)}
                          style={{
                            padding: '12px 15px',
                            borderRadius: '8px',
                            background: 'var(--bg-paper)',
                            border: '1px solid var(--border-light)',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                          }}
                        >
                          <div>
                            <div className="hanzi-sans" style={{ fontSize: '18px', fontWeight: 600 }}>
                              {item.zh}
                            </div>
                            <TonePinyin pinyin={item.pinyin} size={13} />
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                              {item.vi}
                            </div>
                          </div>
                          <Volume2 size={16} color="var(--cinnabar)" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Roleplay Classroom Activity */}
              {lesson.roleplayTask && (
                <div className="editorial-card" style={{ padding: '24px 28px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Users size={16} color="var(--jade)" />
                    <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--jade)' }}>
                      Hoạt động vận dụng giao tiếp · 课堂活动
                    </span>
                  </div>
                  <h3 className="font-display" style={{ margin: '0 0 6px', fontSize: '19px' }}>
                    {lesson.roleplayTask.titleVi}
                  </h3>
                  <p style={{ margin: '0 0 14px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {lesson.roleplayTask.instructionVi}
                  </p>

                  <div
                    style={{
                      padding: '14px 18px',
                      borderRadius: '8px',
                      background: 'var(--cinnabar-soft)',
                      border: '1px solid var(--cinnabar-border)',
                    }}
                  >
                    <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--cinnabar)', marginBottom: '8px' }}>
                      VÍ DỤ MẪU CỦA AI TIỂU NGỮ:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {lesson.roleplayTask.sampleLines.map((line, i) => (
                        <div
                          key={i}
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}
                        >
                          <div>
                            <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{line.speaker}: </span>
                            <span className="hanzi-sans" style={{ fontSize: '16px', fontWeight: 600 }}>
                              {line.zh}
                            </span>
                            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                              <TonePinyin pinyin={line.pinyin} size={12} /> — {line.vi}
                            </div>
                          </div>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => speakChinese(line.zh)}
                          >
                            <Volume2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => goNextStep('overview', 'vocab')}
                >
                   sang Bước 2: Học sâu {lesson.vocabulary.length} Từ vựng <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DEEP VOCABULARY */}
          {activeStep === 'vocab' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* 3-Mode Vocab Learning Switcher: Cards vs Quiz vs Typing */}
              <div
                className="editorial-card"
                style={{
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  background: 'var(--bg-subtle)',
                }}
              >
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    className={`btn btn-sm ${vocabSubView === 'cards' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setVocabSubView('cards')}
                  >
                    <BookOpen size={14} /> 1. Thẻ từ & Bút thuận ({filteredVocab.length})
                  </button>
                  <button
                    className={`btn btn-sm ${vocabSubView === 'quiz' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setVocabSubView('quiz')}
                  >
                    <ListChecks size={14} /> 2. Trắc nghiệm Từ vựng
                  </button>
                  <button
                    className={`btn btn-sm ${vocabSubView === 'typing' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setVocabSubView('typing')}
                  >
                    <Keyboard size={14} /> 3. Luyện gõ Chữ Hán & Pinyin
                  </button>
                </div>

                <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Học thẻ từ xong → chuyển sang Trắc nghiệm & Gõ chữ để nhớ sâu 100%
                </span>
              </div>

              {/* Vocab Toolbar */}
              <div
                className="editorial-card"
                style={{
                  padding: '14px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    className={`btn btn-sm ${vocabFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => setVocabFilter('all')}
                  >
                    Tất cả ({lesson.vocabulary.length})
                  </button>
                  {[1, 2, 3].map((dIdx) => {
                    const cnt = lesson.vocabulary.filter((w) => w.dialogueIndex === dIdx).length;
                    if (!cnt) return null;
                    return (
                      <button
                        key={dIdx}
                        className={`btn btn-sm ${vocabFilter === dIdx ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setVocabFilter(dIdx as 1 | 2 | 3)}
                      >
                        Bài khoá {dIdx} ({cnt})
                      </button>
                    );
                  })}
                  {lesson.vocabulary.some((w) => w.isProperNoun || w.isExtra) && (
                    <button
                      className={`btn btn-sm ${vocabFilter === 'special' ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setVocabFilter('special')}
                    >
                      Danh từ riêng / ★
                    </button>
                  )}
                </div>

                {vocabSubView === 'cards' && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      className={`btn btn-sm ${hidePinyinVocab ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setHidePinyinVocab((v) => !v)}
                    >
                      {hidePinyinVocab ? <Eye size={14} /> : <EyeOff size={14} />}
                      {hidePinyinVocab ? 'Hiện Pinyin' : 'Che Pinyin tự nhẩm'}
                    </button>
                    <button
                      className={`btn btn-sm ${hideMeaningVocab ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setHideMeaningVocab((v) => !v)}
                    >
                      {hideMeaningVocab ? <Eye size={14} /> : <EyeOff size={14} />}
                      {hideMeaningVocab ? 'Hiện nghĩa' : 'Che nghĩa tự nhớ'}
                    </button>
                  </div>
                )}
              </div>

              {vocabSubView !== 'cards' ? (
                <VocabPracticeArena
                  words={filteredVocab}
                  initialMode={vocabSubView === 'typing' ? 'typing' : 'quiz'}
                  deckKey={`lesson-${lesson.id}-filter-${vocabFilter}`}
                  scopeLabel={`Bài ${lesson.id}: ${lesson.titleVi}`}
                />
              ) : (
              /* Vocab Grid */
              <div className="grid-2">
                {filteredVocab.map((word) => {
                  const wp = state.words[word.id];
                  const mastered = wp?.status === 'mastered';
                  const bookmarked = wp?.bookmarked ?? false;
                  const posLabel = POS_LABELS[word.pos]?.vi ?? word.pos;

                  return (
                    <div
                      key={word.id}
                      className="editorial-card"
                      style={{
                        padding: '18px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '12px',
                        borderLeft: mastered
                          ? '4px solid var(--jade)'
                          : bookmarked
                          ? '4px solid var(--amber)'
                          : '4px solid transparent',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                          {/* Mizige Tile + Word Header */}
                          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                            <button
                              onClick={() => setInspectWord(word)}
                              className="mizige-box hanzi-serif"
                              title="Nhấn để xem thứ tự nét viết & bảng tập viết chữ Hán"
                              style={{
                                minWidth: word.hanzi.length > 2 ? '88px' : '68px',
                                height: '68px',
                                padding: '0 10px',
                                fontSize: word.hanzi.length > 3 ? '20px' : word.hanzi.length > 2 ? '24px' : '30px',
                                cursor: 'pointer',
                                color: 'var(--text-ink)',
                              }}
                            >
                              {word.hanzi}
                            </button>

                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '2px' }}>
                                <span
                                  style={{
                                    fontSize: '11.5px',
                                    fontWeight: 700,
                                    padding: '1px 7px',
                                    borderRadius: '4px',
                                    background: 'var(--bg-subtle)',
                                  }}
                                >
                                  {word.pos} · {posLabel}
                                </span>
                                {word.hanViet && (
                                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--cinnabar)' }}>
                                    {word.hanViet}
                                  </span>
                                )}
                                {word.isExtra && (
                                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--amber)' }}>
                                    ★ Mở rộng
                                  </span>
                                )}
                              </div>

                              <div style={{ minHeight: '22px' }}>
                                {hidePinyinVocab ? (
                                  <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                    (Đã ẩn Pinyin)
                                  </span>
                                ) : (
                                  <TonePinyin pinyin={word.pinyin} tones={word.tones} size={16} />
                                )}
                              </div>

                              <div style={{ fontWeight: 600, fontSize: '15.5px', marginTop: '2px' }}>
                                {hideMeaningVocab ? (
                                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                    (Đã ẩn nghĩa tiếng Việt)
                                  </span>
                                ) : (
                                  word.meaningVi
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Audio Buttons */}
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button
                              className="btn btn-outline btn-sm"
                              style={{ padding: '6px 8px' }}
                              onClick={() => speakChinese(word.hanzi, { rate: 0.92 })}
                              title="Nghe chuẩn"
                            >
                              <Volume2 size={14} />
                            </button>
                            <button
                              className="btn btn-outline btn-sm"
                              style={{ padding: '6px 8px' }}
                              onClick={() => setInspectWord(word)}
                              title="Xem bút thuận & Tập viết chữ Hán"
                            >
                              <Pencil size={14} />
                            </button>
                          </div>
                        </div>

                        {word.memoryTipVi && (
                          <div
                            style={{
                              marginTop: '10px',
                              padding: '8px 11px',
                              borderRadius: '6px',
                              background: 'var(--bg-paper)',
                              fontSize: '12.5px',
                              color: 'var(--text-secondary)',
                              border: '1px solid var(--border-light)',
                            }}
                          >
                            <strong style={{ color: 'var(--amber)' }}>Mẹo nhớ:</strong> {word.memoryTipVi}
                          </div>
                        )}

                        {/* Example */}
                        <div
                          style={{
                            marginTop: '8px',
                            padding: '8px 11px',
                            borderRadius: '6px',
                            background: 'var(--bg-subtle)',
                            fontSize: '13px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <div>
                            <div className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15px' }}>
                              {word.example.hanzi}
                            </div>
                            {!hidePinyinVocab && (
                              <TonePinyin pinyin={word.example.pinyin} size={12} />
                            )}
                            {!hideMeaningVocab && (
                              <div style={{ color: 'var(--text-secondary)', fontSize: '12.5px' }}>
                                {word.example.meaningVi}
                              </div>
                            )}
                          </div>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => speakChinese(word.example.hanzi)}
                            title="Nghe câu ví dụ"
                          >
                            <Volume2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingTop: '8px',
                          borderTop: '1px solid var(--border-light)',
                        }}
                      >
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => setInspectWord(word)}
                          style={{ color: 'var(--cinnabar)', paddingLeft: 0 }}
                        >
                          <Pencil size={13} /> Viết nét & Cụm từ
                        </button>

                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            className={`btn btn-sm ${bookmarked ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => toggleWordBookmark(word.id)}
                            title="Lưu từ khó"
                          >
                            <Bookmark size={13} />
                          </button>
                          <button
                            className={`btn btn-sm ${mastered ? 'btn-jade' : 'btn-outline'}`}
                            onClick={() => toggleWordMasteredQuick(word.id)}
                          >
                            <CheckCircle2 size={13} />
                            {mastered ? 'Đã thuộc' : 'Thuộc'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <button className="btn btn-outline" onClick={() => setActiveStep('overview')}>
                  ← Bước 1: Tổng quan
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => goNextStep('vocab', 'dialogue')}
                >
                  Sang Bước 3: Luyện 3 Bài khoá Hội thoại <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SITUATIONAL DIALOGUES */}
          {activeStep === 'dialogue' && currentDialogue && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Dialogue Selector & Audio Studio Controls */}
              <div className="editorial-card" style={{ padding: '18px 22px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '14px',
                  }}
                >
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {lesson.dialogues.map((dlg, idx) => (
                      <button
                        key={dlg.id}
                        className={`btn btn-sm ${dialogueIdx === idx ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => {
                          stopSequenceRef.current?.();
                          stopChineseSpeech();
                          setSpeakingLineIdx(null);
                          setDialogueIdx(idx);
                          setRoleplaySpeaker('none');
                          setRevealedLines({});
                        }}
                      >
                        {dlg.titleVi}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button className="btn btn-primary btn-sm" onClick={handlePlayWholeDialogue}>
                      {speakingLineIdx !== null ? (
                        <>
                          <Square size={13} /> Dừng phát
                        </>
                      ) : (
                        <>
                          <Play size={13} /> Nghe trọn bài khoá
                        </>
                      )}
                    </button>

                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setDialogueRate((r) => (r === 0.9 ? 0.68 : 0.9))}
                    >
                      Tốc độ: {dialogueRate === 0.9 ? 'Chuẩn 1.0x' : 'Chậm 0.7x'}
                    </button>

                    <button
                      className={`btn btn-sm ${showDialoguePinyin ? 'btn-jade' : 'btn-outline'}`}
                      onClick={() => setShowDialoguePinyin((v) => !v)}
                    >
                      Pinyin
                    </button>
                    <button
                      className={`btn btn-sm ${showDialogueVi ? 'btn-jade' : 'btn-outline'}`}
                      onClick={() => setShowDialogueVi((v) => !v)}
                    >
                      Dịch Việt
                    </button>
                  </div>
                </div>

                {/* Situational Context */}
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15px' }}>
                      📍 {currentDialogue.contextZh}
                    </div>
                    <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {currentDialogue.contextVi}
                    </div>
                  </div>

                  {/* Roleplay Shadowing Picker */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--cinnabar)' }}>
                      Đóng vai luyện nói:
                    </span>
                    <select
                      className="select-filter"
                      value={roleplaySpeaker}
                      onChange={(e) => {
                        setRoleplaySpeaker(e.target.value);
                        setRevealedLines({});
                      }}
                    >
                      <option value="none">Không che lời</option>
                      {dialogueSpeakers.map(([spId, label]) => (
                        <option key={spId} value={spId}>
                          Tôi đóng vai {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Conversation Lines */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentDialogue.lines.map((line, lIdx) => {
                  const charProfile = TEXTBOOK_CHARACTERS.find((c) => c.id === line.speakerId);
                  const isMasked = roleplaySpeaker === line.speakerId && !revealedLines[lIdx];
                  const isSpeaking = speakingLineIdx === lIdx;

                  return (
                    <div
                      key={lIdx}
                      className={`dialogue-bubble ${isSpeaking ? 'speaking' : ''}`}
                      style={{
                        display: 'flex',
                        gap: '14px',
                        alignItems: 'flex-start',
                      }}
                    >
                      {/* Speaker Seal Avatar */}
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          background: charProfile?.badgeColor ?? 'var(--cinnabar)',
                          color: '#fff',
                          fontFamily: 'var(--font-hanzi-serif)',
                          fontWeight: 700,
                          fontSize: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {charProfile?.avatarText ?? line.speakerZh.slice(0, 1)}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{line.speakerVi}</span>
                          <span className="hanzi-sans" style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                            ({line.speakerZh})
                          </span>
                          {roleplaySpeaker === line.speakerId && (
                            <span className="seal-stamp" style={{ fontSize: '10px', padding: '1px 6px' }}>
                              Lượt bạn nói
                            </span>
                          )}
                        </div>

                        {isMasked ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div
                              onClick={() => setRevealedLines((prev) => ({ ...prev, [lIdx]: true }))}
                              style={{
                                padding: '10px 14px',
                                borderRadius: '8px',
                                border: '1.5px dashed var(--cinnabar)',
                                background: 'var(--cinnabar-soft)',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--cinnabar)' }}>
                                🎤 Hãy nhìn nghĩa tiếng Việt bên dưới và đọc to tiếng Trung qua Micro (Nhấn vào đây nếu muốn mở chữ Hán):
                              </div>
                              <div style={{ fontSize: '14.5px', color: 'var(--text-ink)', marginTop: '4px', fontWeight: 500 }}>
                                “{line.meaningVi}”
                              </div>
                            </div>
                            <PronunciationCoach
                              targetHanzi={line.hanzi}
                              lessonId={lesson.id}
                              compact
                            />
                          </div>
                        ) : (
                          <>
                            {showDialoguePinyin && (
                              <div style={{ marginBottom: '2px' }}>
                                <TonePinyin pinyin={line.pinyin} size={14} />
                              </div>
                            )}
                            <div className="hanzi-sans" style={{ fontSize: '21px', fontWeight: 600, lineHeight: 1.4 }}>
                              {line.hanzi}
                            </div>
                            {showDialogueVi && (
                              <div style={{ marginTop: '4px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                                {line.meaningVi}
                              </div>
                            )}
                            {(micOpenLines[lIdx] || roleplaySpeaker === line.speakerId) && (
                              <div style={{ marginTop: '10px' }} onClick={(e) => e.stopPropagation()}>
                                <PronunciationCoach
                                  targetHanzi={line.hanzi}
                                  targetPinyin={line.pinyin}
                                  lessonId={lesson.id}
                                  compact
                                />
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                        <button
                          className={`btn btn-sm ${micOpenLines[lIdx] ? 'btn-jade' : 'btn-outline'}`}
                          onClick={() =>
                            setMicOpenLines((prev) => ({ ...prev, [lIdx]: !prev[lIdx] }))
                          }
                          title="Chấm điểm phát âm câu thoại này bằng Micro"
                        >
                          <Mic size={14} />
                        </button>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            setSpeakingLineIdx(lIdx);
                            speakChinese(line.hanzi, {
                              rate: dialogueRate,
                              onEnd: () => setSpeakingLineIdx(null),
                            });
                          }}
                          title="Nghe câu thoại này"
                        >
                          <Volume2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Words Appearing in This Dialogue */}
              {lesson.vocabulary.some((w) => w.dialogueIndex === currentDialogue.index) && (
                <div className="editorial-card" style={{ padding: '16px 20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    Từ mới xuất hiện trong {currentDialogue.titleVi} (nhấn để tra nét viết):
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {lesson.vocabulary
                      .filter((w) => w.dialogueIndex === currentDialogue.index)
                      .map((w) => (
                        <button
                          key={w.id}
                          onClick={() => setInspectWord(w)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '7px',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: '1px solid var(--border-strong)',
                            background: 'var(--bg-paper)',
                            cursor: 'pointer',
                          }}
                        >
                          <span className="hanzi-sans" style={{ fontWeight: 600, fontSize: '16px' }}>
                            {w.hanzi}
                          </span>
                          <TonePinyin pinyin={w.pinyin} tones={w.tones} size={12.5} />
                          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                            · {w.meaningVi}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Xiaoyu Tips (小语助力) */}
              {currentDialogue.xiaoyuTips && currentDialogue.xiaoyuTips.length > 0 && (
                <div
                  className="editorial-card"
                  style={{
                    padding: '18px 22px',
                    background: '#fffaf7',
                    borderColor: 'var(--cinnabar-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Sparkles size={16} color="var(--cinnabar)" />
                    <span style={{ fontWeight: 700, color: 'var(--cinnabar)', fontSize: '14px' }}>
                      Tiểu Ngữ giúp sức · 小语助力
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {currentDialogue.xiaoyuTips.map((tip, idx) => (
                      <div key={idx}>
                        <div style={{ fontWeight: 700, fontSize: '14.5px', marginBottom: '4px' }}>
                          {tip.title}
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                          {tip.contentVi}
                        </div>
                        {tip.examples && tip.examples.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                            {tip.examples.map((ex, eIdx) => (
                              <button
                                key={eIdx}
                                onClick={() => speakChinese(ex.hanzi)}
                                className="btn btn-outline btn-sm"
                              >
                                <span className="hanzi-sans">{ex.hanzi}</span> ({ex.pinyin}) — {ex.meaningVi}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <button className="btn btn-outline" onClick={() => setActiveStep('vocab')}>
                  ← Bước 2: Từ vựng
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => goNextStep('dialogue', 'grammar')}
                >
                  Sang Bước 4: Lớp học Ngữ pháp của Tiểu Ngữ <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: DEEP GRAMMAR MASTERCLASS */}
          {activeStep === 'grammar' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {lesson.grammarPoints.map((gp) => {
                const gState = state.grammar[gp.id] ?? {
                  grammarId: gp.id,
                  understood: false,
                  canUse: false,
                };

                return (
                  <article
                    key={gp.id}
                    className="editorial-card"
                    style={{ padding: '24px 28px', borderTop: '3px solid var(--cinnabar)' }}
                  >
                    {/* Header */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '12px',
                        marginBottom: '14px',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <span className="seal-stamp">
                            LỚP HỌC TIỂU NGỮ #{gp.index}
                          </span>
                          <span className="hanzi-sans" style={{ fontSize: '13.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
                            {gp.titleZh}
                          </span>
                        </div>
                        <h3 className="font-display" style={{ margin: 0, fontSize: '23px' }}>
                          {gp.titleVi}
                        </h3>
                      </div>

                      {/* Textbook 2-Tier Rubric: 理解 & 会用 */}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className={`btn btn-sm ${gState.understood ? 'btn-jade' : 'btn-outline'}`}
                          onClick={() => toggleGrammarState(gp.id, 'understood')}
                        >
                          <CheckCircle2 size={14} /> Đã hiểu (理解)
                        </button>
                        <button
                          className={`btn btn-sm ${gState.canUse ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => toggleGrammarState(gp.id, 'canUse')}
                        >
                          <Sparkles size={14} /> Đã biết dùng (会用)
                        </button>
                      </div>
                    </div>

                    {/* Explanation */}
                    <p style={{ margin: '0 0 18px', fontSize: '15px', color: 'var(--text-ink)', lineHeight: 1.65 }}>
                      {gp.explanationVi}
                    </p>

                    {/* Formula Table */}
                    {gp.formulas.length > 0 && (
                      <div
                        style={{
                          border: '1px solid var(--border-strong)',
                          borderRadius: '8px',
                          overflowX: 'auto',
                          marginBottom: '18px',
                        }}
                      >
                        <table className="formula-table">
                          <thead>
                            <tr>
                              <th style={{ width: '130px' }}>Thể câu</th>
                              <th>Cấu trúc ngữ pháp</th>
                              <th>Ví dụ chuẩn & Phát âm</th>
                            </tr>
                          </thead>
                          <tbody>
                            {gp.formulas.map((row, rIdx) => (
                              <tr key={rIdx}>
                                <td style={{ fontWeight: 700, color: 'var(--cinnabar)' }}>
                                  {row.label}
                                </td>
                                <td>
                                  <code
                                    className="font-mono"
                                    style={{
                                      fontSize: '13px',
                                      padding: '3px 8px',
                                      borderRadius: '4px',
                                      background: 'var(--bg-subtle)',
                                      fontWeight: 600,
                                    }}
                                  >
                                    {row.pattern}
                                  </code>
                                </td>
                                <td>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                                    <div>
                                      <div className="hanzi-sans" style={{ fontWeight: 600, fontSize: '16px' }}>
                                        {row.exampleZh}
                                      </div>
                                      <TonePinyin pinyin={row.examplePinyin} size={12.5} />
                                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                        {row.exampleVi}
                                      </div>
                                    </div>
                                    <button
                                      className="btn btn-ghost btn-sm"
                                      onClick={() => speakChinese(row.exampleZh)}
                                    >
                                      <Volume2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Deep Usage Notes & Pitfalls */}
                    {gp.usageNotesVi.length > 0 && (
                      <div
                        style={{
                          padding: '14px 18px',
                          borderRadius: '8px',
                          background: 'var(--amber-soft)',
                          border: '1px solid var(--amber-border)',
                          marginBottom: '18px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '7px',
                            fontWeight: 700,
                            fontSize: '13.5px',
                            color: 'var(--amber)',
                            marginBottom: '6px',
                          }}
                        >
                          <AlertTriangle size={15} /> Lưu ý chuyên sâu & Lỗi người Việt hay mắc
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px', color: 'var(--text-ink)' }}>
                          {gp.usageNotesVi.map((note, nIdx) => (
                            <li key={nIdx} style={{ marginBottom: '4px' }}>
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Example Sentences */}
                    <div style={{ marginBottom: gp.miniExercises.length > 0 ? '18px' : 0 }}>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          color: 'var(--text-muted)',
                          marginBottom: '8px',
                        }}
                      >
                        Các câu mẫu thực tế trong giáo trình
                      </div>
                      <div className="grid-2">
                        {gp.examples.map((ex, eIdx) => (
                          <div
                            key={eIdx}
                            style={{
                              padding: '12px 14px',
                              borderRadius: '8px',
                              background: 'var(--bg-paper)',
                              border: '1px solid var(--border-light)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '10px',
                            }}
                          >
                            <div>
                              <div className="hanzi-sans" style={{ fontSize: '17px', fontWeight: 600 }}>
                                {ex.hanzi}
                              </div>
                              <TonePinyin pinyin={ex.pinyin} size={13} />
                              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                {ex.meaningVi}
                              </div>
                            </div>
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => speakChinese(ex.hanzi)}
                            >
                              <Volume2 size={15} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mini-Exercises */}
                    {gp.miniExercises.length > 0 && (
                      <div style={{ paddingTop: '14px', borderTop: '1px dashed var(--border-strong)' }}>
                        <div
                          style={{
                            fontSize: '12.5px',
                            fontWeight: 700,
                            color: 'var(--jade)',
                            marginBottom: '10px',
                            textTransform: 'uppercase',
                          }}
                        >
                          ⚡ Thực hành áp dụng ngay điểm ngữ pháp #{gp.index}
                        </div>
                        <ExerciseRunner exercises={gp.miniExercises} compact />
                      </div>
                    )}
                  </article>
                );
              })}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                <button className="btn btn-outline" onClick={() => setActiveStep('dialogue')}>
                  ← Bước 3: Bài khoá
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => goNextStep('grammar', 'practice')}
                >
                  Sang Bước 5: Làm Bài tập Tổng hợp & Chốt bài <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: COMPREHENSIVE EXERCISES, EASTER EGG & UNIT CHECKPOINT */}
          {activeStep === 'practice' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <div className="editorial-card" style={{ padding: '22px 26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '6px' }}>
                  <span className="seal-stamp">BÀI TẬP TỔNG HỢP · 综合练习</span>
                  {lessonProgress?.bestQuizScore ? (
                    <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--jade)' }}>
                      Điểm cao nhất đã lưu: {lessonProgress.bestQuizScore}%
                    </span>
                  ) : null}
                </div>
                <h2 className="font-display" style={{ margin: '4px 0 6px', fontSize: '23px' }}>
                  Kiểm tra làm chủ Bài {lesson.id}: {lesson.titleVi}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
                  Hoàn thành các bài tập điền từ, sắp xếp trật tự câu tiếng Trung và phản xạ tình huống bên dưới để chốt kiến thức toàn bài.
                </p>
              </div>

              <ExerciseRunner
                exercises={lesson.exercises}
                onCompleteScore={(pct) => recordLessonQuizScore(lesson.id, pct)}
              />

              {/* Xiaoyu Easter Egg (小语的彩蛋) */}
              {lesson.easterEgg && (
                <div
                  className="editorial-card"
                  style={{
                    padding: '22px 26px',
                    background: 'linear-gradient(135deg, #fffdf9 0%, #fceee9 100%)',
                    borderColor: 'var(--cinnabar-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Gift size={17} color="var(--cinnabar)" />
                    <span style={{ fontWeight: 700, color: 'var(--cinnabar)', fontSize: '13px', textTransform: 'uppercase' }}>
                      Món quà của Tiểu Ngữ · 小语的彩蛋
                    </span>
                  </div>
                  <h3 className="font-display" style={{ margin: '0 0 8px', fontSize: '21px' }}>
                    {lesson.easterEgg.titleZh} — {lesson.easterEgg.titleVi}
                  </h3>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', color: 'var(--text-secondary)' }}>
                    {lesson.easterEgg.summaryVi}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '14px' }}>
                    {lesson.easterEgg.keyPointsVi.map((pt, idx) => (
                      <li key={idx} style={{ marginBottom: '5px' }}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 3-Lesson Unit Checkpoint (学习小结) */}
              {lesson.unitCheckpoint && (
                <div className="editorial-card" style={{ padding: '24px 28px', borderTop: '3px solid var(--jade)' }}>
                  <span className="seal-stamp" style={{ borderColor: 'var(--jade)', color: 'var(--jade)', background: 'var(--jade-soft)' }}>
                    TỔNG KẾT CHẶNG · 学习小结 ({lesson.unitCheckpoint.rangeLabel})
                  </span>
                  <h3 className="font-display" style={{ margin: '10px 0 8px', fontSize: '22px' }}>
                    Bảng tự đánh giá năng lực {lesson.unitCheckpoint.rangeLabel}
                  </h3>
                  <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                    Hãy tự kiểm tra xem bạn đã hiểu và tự tin nói được các mẫu câu mục tiêu của cả cụm 3 bài này chưa:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {lesson.unitCheckpoint.canDoStatements.map((st, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'var(--bg-paper)',
                          border: '1px solid var(--border-light)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '14px' }}>{st.skillVi}</div>
                          <div className="hanzi-sans" style={{ fontSize: '15.5px', color: 'var(--cinnabar)', fontWeight: 600, marginTop: '2px' }}>
                            Ví dụ: {st.exampleZh}{' '}
                            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                              ({st.exampleVi})
                            </span>
                          </div>
                        </div>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => speakChinese(st.exampleZh)}
                        >
                          <Volume2 size={14} /> Nghe
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Lesson & Move Forward */}
              <div
                className="editorial-card"
                style={{
                  padding: '20px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  background: 'var(--bg-ink)',
                  color: '#faf7f2',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>
                    Hoàn tất chu trình học Bài {lesson.id}!
                  </div>
                  <div style={{ fontSize: '13px', color: '#c8c0b4' }}>
                    Đánh dấu hoàn thành bài học hoặc chuyển ngay sang bài kế tiếp trong lộ trình.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-jade"
                    onClick={() => markLessonStepDone(lesson.id, 'practice')}
                  >
                    <CheckCircle2 size={15} /> Đánh dấu hoàn thành Bài {lesson.id}
                  </button>
                  {nextLesson && (
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        markLessonStepDone(lesson.id, 'practice');
                        navigate(`/lesson/${nextLesson.id}`);
                      }}
                    >
                      Học tiếp Bài {nextLesson.id}: {nextLesson.titleZh} <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <MizigeCanvasModal word={inspectWord} onClose={() => setInspectWord(null)} />
    </div>
  );
};
