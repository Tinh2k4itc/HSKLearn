import React, { useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  GraduationCap,
  Keyboard,
  ListChecks,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getCourseBySlug } from '../data/coursesCatalog';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

export const CourseBookPage: React.FC = () => {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const course = getCourseBySlug(courseSlug || 'new-hsk-1');
  const { state } = useLearning();
  const pageRef = useRef<HTMLDivElement | null>(null);

  if (!course || course.status !== 'published' || !course.lessons || !course.units) {
    return <Navigate to="/dashboard" replace />;
  }

  const lessons = course.lessons;
  const units = course.units;

  // Determine active unit (the first unit that has an uncompleted lesson)
  const defaultActiveUnitId = useMemo(() => {
    const nextLesson = lessons.find((l) => !state.lessons[l.id]?.completed) ?? lessons[0];
    return nextLesson?.unitId ?? 1;
  }, [lessons, state.lessons]);

  const [openUnitId, setOpenUnitId] = useState<number | 'all'>(defaultActiveUnitId);
  useGsapPageReveal(pageRef, [courseSlug]);

  const bookStats = useMemo(() => {
    const allWords = lessons.flatMap((l) => l.vocabulary);
    const masteredWords = allWords.filter((w) => state.words[w.id]?.status === 'mastered').length;
    const allGrammar = lessons.flatMap((l) => l.grammarPoints);
    const understoodGrammar = allGrammar.filter((g) => state.grammar[g.id]?.understood).length;
    const completedLessons = lessons.filter((l) => state.lessons[l.id]?.completed).length;
    const nextLesson = lessons.find((l) => !state.lessons[l.id]?.completed) ?? lessons[0];
    const pct = Math.round(
      ((masteredWords / Math.max(1, allWords.length)) * 0.5 +
        (understoodGrammar / Math.max(1, allGrammar.length)) * 0.25 +
        (completedLessons / Math.max(1, lessons.length)) * 0.25) *
        100
    );

    return {
      totalWords: allWords.length,
      masteredWords,
      totalGrammar: allGrammar.length,
      understoodGrammar,
      completedLessons,
      nextLesson,
      pct,
    };
  }, [lessons, state]);

  return (
    <div ref={pageRef} className="page-container">
      {/* Top Breadcrumb */}
      <div style={{ marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Link to="/dashboard" className="btn btn-outline btn-sm">
          <ArrowLeft size={14} /> Quay lại Tủ sách Dashboard
        </Link>
        <span style={{ color: 'var(--border-strong)' }}>/</span>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 600 }}>
          {course.titleVi} ({course.titleZh})
        </span>
      </div>

      {/* Tactile Book Spine Overview Header */}
      <section
        className="editorial-card book-hero-grid"
        style={{
          padding: '26px 28px',
          marginBottom: '26px',
        }}
      >
        {/* Visual 3D Textbook Cover */}
        <div
          data-gsap="book-cover"
          className="book-3d-spine"
          style={{
            height: '226px',
            borderRadius: '6px 14px 14px 6px',
            background: `linear-gradient(145deg, ${course.coverPrimary} 0%, ${course.coverSecondary} 100%)`,
            color: '#fffdf9',
            padding: '18px 16px',
            position: 'relative',
            boxShadow: '-6px 8px 20px rgba(25,23,21,0.18), inset 8px 0 14px rgba(0,0,0,0.22)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderLeft: '6px solid rgba(255,255,255,0.22)',
          }}
        >
          <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', opacity: 0.85 }}>
            {course.code}
          </div>
          <div>
            <div className="hanzi-serif" style={{ fontSize: '23px', lineHeight: 1.2, marginBottom: '4px' }}>
              {course.titleZh}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, opacity: 0.92 }}>
              {course.titleVi}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <span style={{ fontSize: '11px', opacity: 0.8 }}>{course.lessonsCount} Bài học</span>
            <span
              className="hanzi-serif"
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.45)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px',
              }}
            >
              {course.sealChar}
            </span>
          </div>
        </div>

        {/* Book Details & Actions */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="seal-stamp">{course.code}</span>
            <span style={{ fontSize: '12.5px', color: 'var(--jade)', fontWeight: 700 }}>
              ● Tiến độ sách: {bookStats.pct}% ({bookStats.completedLessons}/{lessons.length} bài)
            </span>
          </div>

          <h1 className="font-display" style={{ margin: '0 0 6px', fontSize: '28px' }}>
            {course.titleVi} — {course.titleZh}
          </h1>
          <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '14.5px', maxWidth: '760px' }}>
            {course.descriptionVi}
          </p>

          {/* Compact Progress Bar + Metrics */}
          <div style={{ maxWidth: '580px', marginBottom: '18px' }}>
            <div className="progress-track" style={{ marginBottom: '10px' }}>
              <div className="progress-fill" style={{ width: `${bookStats.pct}%` }} />
            </div>
            <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <span>
                <BookOpen size={13} style={{ verticalAlign: '-2px' }} /> Từ vựng thuộc:{' '}
                <strong>{bookStats.masteredWords}/{bookStats.totalWords}</strong>
              </span>
              <span>
                <GraduationCap size={14} style={{ verticalAlign: '-2px' }} /> Ngữ pháp nắm:{' '}
                <strong>{bookStats.understoodGrammar}/{bookStats.totalGrammar}</strong>
              </span>
              <span>
                <MessageSquare size={13} style={{ verticalAlign: '-2px' }} /> Hội thoại:{' '}
                <strong>{course.dialoguesCount} bài khoá</strong>
              </span>
            </div>
          </div>

          {/* Focused Book Actions */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {bookStats.nextLesson && (
              <Link to={`/lesson/${bookStats.nextLesson.id}`} className="btn btn-primary">
                Học tiếp Bài {bookStats.nextLesson.id}: {bookStats.nextLesson.titleZh}
                <ArrowRight size={15} />
              </Link>
            )}
            <Link to="/vocabulary?mode=quiz" className="btn btn-outline">
              <ListChecks size={15} /> Trắc nghiệm Từ vựng sách này
            </Link>
            <Link to="/vocabulary?mode=typing" className="btn btn-outline">
              <Keyboard size={15} /> Luyện gõ Chữ Hán
            </Link>
            <Link to="/practice" className="btn btn-outline">
              <Sparkles size={15} /> Flashcard SRS & Thi thử
            </Link>
          </div>
        </div>
      </section>

      {/* Focused Table of Contents Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div>
          <h2 className="font-display" style={{ margin: 0, fontSize: '23px' }}>
            Mục Lục Sách · 5 Chặng Học Tập Tuần Tự
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Mở từng chặng để học tập trung, tránh dàn trải — mỗi bài gồm 5 bước chuyên sâu
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {units.map((u) => (
            <button
              key={u.id}
              className={`btn btn-sm ${openUnitId === u.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setOpenUnitId(u.id)}
            >
              Chặng {u.id}
            </button>
          ))}
          <button
            className={`btn btn-sm ${openUnitId === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setOpenUnitId('all')}
          >
            Mở cả 5 chặng
          </button>
        </div>
      </div>

      {/* Collapsible Units with Clean Horizontal Chapter Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {units.map((unit) => {
          const isOpen = openUnitId === 'all' || openUnitId === unit.id;
          const unitLessons = lessons.filter((l) => l.unitId === unit.id);
          const doneCount = unitLessons.filter((l) => state.lessons[l.id]?.completed).length;

          return (
            <div key={unit.id} className="editorial-card" style={{ overflow: 'hidden' }}>
              {/* Accordion Header */}
              <div
                onClick={() => setOpenUnitId(isOpen && openUnitId !== 'all' ? 0 : unit.id)}
                style={{
                  padding: '16px 22px',
                  background: isOpen ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span className="seal-stamp">{unit.accentLabel}</span>
                    <h3 className="font-display" style={{ margin: 0, fontSize: '19px' }}>
                      {unit.titleVi}
                    </h3>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                    {unit.subtitleVi}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: '999px',
                      background: doneCount === unitLessons.length ? 'var(--jade-soft)' : 'var(--bg-paper)',
                      color: doneCount === unitLessons.length ? 'var(--jade)' : 'var(--text-secondary)',
                      border: '1px solid var(--border-light)',
                    }}
                  >
                    {doneCount}/{unitLessons.length} bài xong
                  </span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* Clean Scannable Lesson Rows */}
              {isOpen && (
                <div style={{ padding: '12px 20px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '2px 2px 6px' }}>
                    Trọng tâm chặng: {unit.focusSummaryVi}
                  </div>

                  {unitLessons.map((lesson) => {
                    const lp = state.lessons[lesson.id];
                    const masteredInLesson = lesson.vocabulary.filter(
                      (w) => state.words[w.id]?.status === 'mastered'
                    ).length;
                    const stepsDone = Math.min(5, lp?.completedSteps?.length ?? 0);

                    return (
                      <div
                        key={lesson.id}
                        style={{
                          padding: '14px 18px',
                          borderRadius: '10px',
                          border: '1px solid var(--border-light)',
                          borderLeft: lp?.completed
                            ? '4px solid var(--jade)'
                            : stepsDone > 0
                            ? '4px solid var(--amber)'
                            : '4px solid var(--cinnabar)',
                          background: 'var(--bg-paper)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 380px' }}>
                          <div
                            className="font-mono"
                            style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '8px',
                              background: lp?.completed ? 'var(--jade-soft)' : 'var(--bg-elevated)',
                              border: '1px solid var(--border-strong)',
                              color: lp?.completed ? 'var(--jade)' : 'var(--cinnabar)',
                              fontWeight: 700,
                              fontSize: '14px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {lp?.completed ? <CheckCircle2 size={18} /> : String(lesson.id).padStart(2, '0')}
                          </div>

                          <div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
                              <span className="hanzi-serif" style={{ fontSize: '21px' }}>
                                {lesson.titleZh}
                              </span>
                              <TonePinyin pinyin={lesson.titlePinyin} size={13} />
                              <button
                                className="btn btn-ghost btn-sm"
                                style={{ padding: '2px 5px' }}
                                onClick={() => speakChinese(lesson.titleZh)}
                                title="Nghe tiêu đề bài"
                              >
                                <Volume2 size={13} />
                              </button>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-ink)' }}>
                              {lesson.titleVi}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '3px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                              <span>{lesson.vocabulary.length} từ mới</span>
                              <span>·</span>
                              <span>{lesson.grammarPoints.length} ngữ pháp</span>
                              <span>·</span>
                              <span>{lesson.dialogues.length} hội thoại</span>
                              <span>·</span>
                              <span>
                                <Clock size={11} style={{ verticalAlign: '-1px' }} /> ~{lesson.estimatedMinutes}p
                              </span>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                          <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--text-secondary)' }}>
                            <div>
                              Thuộc từ: <strong>{masteredInLesson}/{lesson.vocabulary.length}</strong>
                            </div>
                            <div style={{ color: 'var(--text-muted)' }}>
                              Tiến độ: {stepsDone}/5 bước
                              {lp?.bestQuizScore ? ` · ${lp.bestQuizScore}%` : ''}
                            </div>
                          </div>

                          <Link to={`/lesson/${lesson.id}`} className="btn btn-primary btn-sm">
                            {stepsDone > 0 ? 'Học tiếp' : 'Vào học'} <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
