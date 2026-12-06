import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ALL_GRAMMAR_POINTS, ALL_LESSONS, ALL_VOCABULARY } from '../data/curriculumIndex';
import { UNITS_METADATA } from '../data/foundationData';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { speakChinese } from '../utils/speech';

export const RoadmapPage: React.FC = () => {
  const { state } = useLearning();
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');

  const stats = useMemo(() => {
    const now = Date.now();
    const totalWords = ALL_VOCABULARY.length;
    const masteredWords = ALL_VOCABULARY.filter(
      (w) => state.words[w.id]?.status === 'mastered'
    ).length;
    const learningWords = ALL_VOCABULARY.filter(
      (w) => state.words[w.id]?.status === 'learning'
    ).length;
    const dueWords = ALL_VOCABULARY.filter((w) => {
      const p = state.words[w.id];
      return p && p.nextReviewAt <= now;
    }).length;

    const totalGrammar = ALL_GRAMMAR_POINTS.length;
    const understoodGrammar = ALL_GRAMMAR_POINTS.filter(
      (g) => state.grammar[g.id]?.understood
    ).length;
    const canUseGrammar = ALL_GRAMMAR_POINTS.filter(
      (g) => state.grammar[g.id]?.canUse
    ).length;

    const completedLessons = ALL_LESSONS.filter((l) => state.lessons[l.id]?.completed).length;

    const nextLesson =
      ALL_LESSONS.find((l) => !state.lessons[l.id]?.completed) ?? ALL_LESSONS[0];

    return {
      totalWords,
      masteredWords,
      learningWords,
      dueWords,
      totalGrammar,
      understoodGrammar,
      canUseGrammar,
      completedLessons,
      nextLesson,
    };
  }, [state]);

  const visibleUnits =
    selectedUnit === 'all'
      ? UNITS_METADATA
      : UNITS_METADATA.filter((u) => u.id === selectedUnit);

  const overallPercent = Math.round(
    ((stats.masteredWords / Math.max(1, stats.totalWords)) * 0.5 +
      (stats.understoodGrammar / Math.max(1, stats.totalGrammar)) * 0.3 +
      (stats.completedLessons / 15) * 0.2) *
      100
  );

  return (
    <div className="page-container">
      {/* Editorial Hero */}
      <section className="editorial-hero" style={{ marginBottom: '28px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(280px, 1fr)',
            gap: '28px',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span className="seal-stamp seal-stamp-filled">CHUẨN HSK 3.0 MỚI NHẤT</span>
              <span style={{ fontSize: '12.5px', color: '#cfc7bc', fontWeight: 500 }}>
                Giáo trình New HSK 1 (新HSK教程 1) · 5 Chặng · 15 Bài Học Chuyên Sâu
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                margin: '0 0 12px',
                fontSize: 'clamp(28px, 3.3vw, 40px)',
                lineHeight: 1.18,
                fontWeight: 700,
                color: '#faf7f2',
              }}
            >
              Làm chủ Từ vựng, Bút thuận & Ngữ pháp Tiếng Trung từ Gốc
            </h1>

            <p style={{ margin: '0 0 22px', color: '#d4cdc2', fontSize: '15px', maxWidth: '680px' }}>
              Lộ trình học sâu từng bài theo chu trình 5 bước: Khởi động ngữ âm → Từ vựng Mễ tự cách & Bút thuận → 3 Bài khoá hội thoại phân vai → Lớp học ngữ pháp của Tiểu Ngữ → Bài tập thực chiến & Ôn tập ngắt quãng SM-2.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {stats.nextLesson && (
                <Link to={`/lesson/${stats.nextLesson.id}`} className="btn btn-primary">
                  Học tiếp Bài {stats.nextLesson.id}: {stats.nextLesson.titleZh}
                  <ArrowRight size={16} />
                </Link>
              )}
              <Link
                to="/practice"
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#faf7f2',
                  borderColor: 'rgba(255,255,255,0.2)',
                }}
              >
                <Sparkles size={15} />
                {stats.dueWords > 0
                  ? `Ôn ngay ${stats.dueWords} từ đến hạn SRS`
                  : 'Vào phòng Flashcard & Luyện đề'}
              </Link>
              <Link
                to="/foundation"
                className="btn"
                style={{
                  background: 'transparent',
                  color: '#d4cdc2',
                  borderColor: 'rgba(255,255,255,0.16)',
                }}
              >
                Bảng Pinyin & Biến điệu
              </Link>
            </div>
          </div>

          {/* Right Progress Summary Card */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '12px',
              padding: '20px 22px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
              <span style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#bfb7ab' }}>
                Tổng tiến độ làm chủ HSK 1
              </span>
              <span className="font-mono" style={{ fontSize: '24px', fontWeight: 700, color: '#faf7f2' }}>
                {overallPercent}%
              </span>
            </div>
            <div className="progress-track" style={{ background: 'rgba(255,255,255,0.12)', marginBottom: '16px' }}>
              <div className="progress-fill" style={{ width: `${overallPercent}%` }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)' }}>
                <div style={{ fontSize: '11.5px', color: '#bfb7ab' }}>Từ vựng đã thuộc</div>
                <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, marginTop: '2px' }}>
                  {stats.masteredWords} <span style={{ fontSize: '13px', color: '#9c9488' }}>/ {stats.totalWords}</span>
                </div>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)' }}>
                <div style={{ fontSize: '11.5px', color: '#bfb7ab' }}>Ngữ pháp nắm vững</div>
                <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, marginTop: '2px' }}>
                  {stats.understoodGrammar} <span style={{ fontSize: '13px', color: '#9c9488' }}>/ {stats.totalGrammar}</span>
                </div>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)' }}>
                <div style={{ fontSize: '11.5px', color: '#bfb7ab' }}>Bài học hoàn tất</div>
                <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, marginTop: '2px' }}>
                  {stats.completedLessons} <span style={{ fontSize: '13px', color: '#9c9488' }}>/ 15 bài</span>
                </div>
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)' }}>
                <div style={{ fontSize: '11.5px', color: '#bfb7ab' }}>Đã biết dùng (会用)</div>
                <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, marginTop: '2px' }}>
                  {stats.canUseGrammar} <span style={{ fontSize: '13px', color: '#9c9488' }}>điểm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Method Strip */}
      <section
        className="editorial-card"
        style={{
          padding: '18px 22px',
          marginBottom: '28px',
          background: 'var(--bg-elevated)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={17} color="var(--cinnabar)" />
            <span style={{ fontWeight: 700, fontSize: '14.5px' }}>
              Phương pháp Học Sâu 5 Bước trong mỗi Bài học (45–60 phút/bài)
            </span>
          </div>
          <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
            Tất cả 15 bài đều mở sẵn để bạn tự do học tuần tự hoặc ôn nhảy cóc
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
          }}
        >
          {[
            { step: '01', title: 'Khởi động & Ngữ âm', desc: 'Mục tiêu giao tiếp, bài vè luyện thanh điệu & khởi động từ mới.' },
            { step: '02', title: 'Từ vựng Mễ tự cách', desc: 'Phát âm 2 tốc độ, Hán-Việt, chiết tự bộ thủ & viết chữ đúng bút thuận.' },
            { step: '03', title: '3 Bài khoá Phân vai', desc: 'Nghe hội thoại tình huống, bật/tắt Pinyin & đóng vai che lời nhân vật.' },
            { step: '04', title: 'Lớp học Tiểu Ngữ', desc: 'Công thức ngữ pháp 3 chiều, lưu ý lỗi sai người Việt & bài tập tại chỗ.' },
            { step: '05', title: 'Tổng hợp & SRS', desc: 'Làm bài tập tổng hợp, khám phá văn hoá & đưa từ vào lịch ôn SM-2.' },
          ].map((item) => (
            <div
              key={item.step}
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'var(--bg-paper)',
                border: '1px solid var(--border-light)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span className="font-mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--cinnabar)' }}>
                  BƯỚC {item.step}
                </span>
                <span style={{ fontWeight: 700, fontSize: '13.5px' }}>{item.title}</span>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Unit Filter Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '22px',
        }}
      >
        <div>
          <h2 className="font-display" style={{ margin: 0, fontSize: '26px' }}>
            Lộ Trình Chi Tiết 5 Chặng · 15 Bài Học
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Bám sát 100% nội dung Giáo trình New HSK 1 — từ bài nhập môn chào hỏi đến giao tiếp sân bay
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${selectedUnit === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedUnit('all')}
          >
            Tất cả 5 chặng
          </button>
          {UNITS_METADATA.map((u) => (
            <button
              key={u.id}
              className={`btn btn-sm ${selectedUnit === u.id ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedUnit(u.id)}
            >
              Chặng {u.id} (Bài {u.lessonIds[0]}–{u.lessonIds[2]})
            </button>
          ))}
        </div>
      </div>

      {/* Units & Lesson Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
        {visibleUnits.map((unit) => {
          const unitLessons = ALL_LESSONS.filter((l) => l.unitId === unit.id);
          const unitWords = unitLessons.flatMap((l) => l.vocabulary);
          const unitMastered = unitWords.filter(
            (w) => state.words[w.id]?.status === 'mastered'
          ).length;
          const unitPct = Math.round((unitMastered / Math.max(1, unitWords.length)) * 100);

          return (
            <section key={unit.id}>
              {/* Unit Header */}
              <div
                style={{
                  padding: '18px 22px',
                  borderRadius: '12px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-strong)',
                  marginBottom: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px',
                }}
              >
                <div style={{ maxWidth: '820px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <span className="seal-stamp">{unit.accentLabel}</span>
                    <h3 className="font-display" style={{ margin: 0, fontSize: '21px' }}>
                      {unit.titleVi}
                    </h3>
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                    {unit.focusSummaryVi}
                  </div>
                </div>

                <div style={{ minWidth: '190px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', fontWeight: 600, marginBottom: '5px' }}>
                    <span>Thuộc từ chặng {unit.id}</span>
                    <span className="font-mono">
                      {unitMastered}/{unitWords.length} ({unitPct}%)
                    </span>
                  </div>
                  <div className="progress-track" style={{ background: 'var(--bg-elevated)' }}>
                    <div className="progress-fill progress-fill-jade" style={{ width: `${unitPct}%` }} />
                  </div>
                </div>
              </div>

              {/* 3 Lesson Cards */}
              <div className="grid-3">
                {unitLessons.map((lesson) => {
                  const lp = state.lessons[lesson.id];
                  const masteredInLesson = lesson.vocabulary.filter(
                    (w) => state.words[w.id]?.status === 'mastered'
                  ).length;
                  const stepsDone = lp?.completedSteps?.length ?? 0;

                  return (
                    <div
                      key={lesson.id}
                      className="editorial-card editorial-card-hover"
                      style={{
                        padding: '20px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '14px',
                        borderTop: lp?.completed
                          ? '3px solid var(--jade)'
                          : '3px solid var(--cinnabar)',
                      }}
                    >
                      <div>
                        {/* Card Top Meta */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '10px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="seal-stamp">
                              Bài {String(lesson.id).padStart(2, '0')}
                            </span>
                            <span
                              style={{
                                fontSize: '12px',
                                color: 'var(--text-muted)',
                                fontWeight: 600,
                              }}
                            >
                              {lesson.themeTagVi}
                            </span>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '4px 6px' }}
                              onClick={() => speakChinese(lesson.titleZh)}
                              title="Nghe tiêu đề bài"
                            >
                              <Volume2 size={14} />
                            </button>
                            {lp?.completed && (
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  fontSize: '11.5px',
                                  fontWeight: 700,
                                  color: 'var(--jade)',
                                  background: 'var(--jade-soft)',
                                  padding: '2px 8px',
                                  borderRadius: '999px',
                                }}
                              >
                                <CheckCircle2 size={12} /> Hoàn thành
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Chinese & Vietnamese Titles */}
                        <h4
                          className="hanzi-serif"
                          style={{ margin: '0 0 2px', fontSize: '25px', lineHeight: 1.25 }}
                        >
                          {lesson.titleZh}
                        </h4>
                        <div style={{ marginBottom: '6px' }}>
                          <TonePinyin pinyin={lesson.titlePinyin} size={13.5} />
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '15.5px', color: 'var(--text-ink)', marginBottom: '8px' }}>
                          {lesson.titleVi}
                        </div>
                        <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {lesson.summaryVi}
                        </p>

                        {/* Stats Chips */}
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px',
                            fontSize: '12px',
                            color: 'var(--text-secondary)',
                            marginBottom: '12px',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'var(--bg-paper)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                            <BookOpen size={12} color="var(--cinnabar)" />
                            {lesson.vocabulary.length} từ mới
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'var(--bg-paper)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                            <MessageSquare size={12} color="var(--jade)" />
                            {lesson.dialogues.length} bài khoá
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'var(--bg-paper)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                            <GraduationCap size={12} color="var(--indigo)" />
                            {lesson.grammarPoints.length} ngữ pháp
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'var(--bg-paper)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
                            <Clock size={12} color="var(--amber)" />
                            ~{lesson.estimatedMinutes}p
                          </span>
                        </div>

                        {/* Grammar Preview List */}
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '7px',
                            background: 'var(--bg-paper)',
                            border: '1px solid var(--border-light)',
                          }}
                        >
                          <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: '5px' }}>
                            Trọng tâm ngữ pháp trong bài:
                          </div>
                          <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                            {lesson.grammarPoints.slice(0, 3).map((gp) => (
                              <li key={gp.id} style={{ marginBottom: '2px' }}>
                                {gp.titleVi}
                              </li>
                            ))}
                            {lesson.grammarPoints.length > 3 && (
                              <li style={{ color: 'var(--cinnabar)', fontWeight: 600 }}>
                                +{lesson.grammarPoints.length - 3} chủ điểm nữa
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-light)' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: 'var(--text-muted)',
                            marginBottom: '10px',
                          }}
                        >
                          <span>
                            Đã thuộc: <strong>{masteredInLesson}/{lesson.vocabulary.length}</strong> từ
                          </span>
                          <span>
                            Tiến trình: <strong>{Math.min(5, stepsDone)}/5</strong> bước
                            {lp?.bestQuizScore ? ` · Đạt ${lp.bestQuizScore}%` : ''}
                          </span>
                        </div>

                        <Link
                          to={`/lesson/${lesson.id}`}
                          className="btn btn-primary"
                          style={{ width: '100%' }}
                        >
                          Vào phòng học chuyên sâu
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
