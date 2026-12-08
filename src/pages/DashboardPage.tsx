import React, { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Flame,
  GraduationCap,
  Keyboard,
  Languages,
  Library,
  ListChecks,
  Sparkles,
} from 'lucide-react';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import { ALL_GRAMMAR_POINTS, ALL_LESSONS, ALL_VOCABULARY } from '../data/curriculumIndex';
import { useLearning } from '../context/LearningContext';
import { useGsapPageReveal } from '../utils/gsapSetup';

export const DashboardPage: React.FC = () => {
  const { state, user } = useLearning();
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapPageReveal(pageRef, []);

  const stats = useMemo(() => {
    const now = Date.now();
    const totalWords = ALL_VOCABULARY.length;
    const masteredWords = ALL_VOCABULARY.filter(
      (w) => state.words[w.id]?.status === 'mastered'
    ).length;
    const dueWords = ALL_VOCABULARY.filter((w) => {
      const p = state.words[w.id];
      return p && p.nextReviewAt <= now;
    }).length;

    const totalGrammar = ALL_GRAMMAR_POINTS.length;
    const understoodGrammar = ALL_GRAMMAR_POINTS.filter(
      (g) => state.grammar[g.id]?.understood
    ).length;

    const completedLessons = ALL_LESSONS.filter((l) => state.lessons[l.id]?.completed).length;
    const nextLesson =
      ALL_LESSONS.find((l) => !state.lessons[l.id]?.completed) ?? ALL_LESSONS[0];

    const hsk1Pct = Math.round(
      ((masteredWords / Math.max(1, totalWords)) * 0.5 +
        (understoodGrammar / Math.max(1, totalGrammar)) * 0.25 +
        (completedLessons / Math.max(1, ALL_LESSONS.length)) * 0.25) *
        100
    );

    return {
      totalWords,
      masteredWords,
      dueWords,
      totalGrammar,
      understoodGrammar,
      completedLessons,
      nextLesson,
      hsk1Pct,
    };
  }, [state]);

  const activeBook = COURSES_CATALOG.find((c) => c.slug === 'new-hsk-1')!;
  const upcomingBooks = COURSES_CATALOG.filter((c) => c.status === 'coming-soon');

  return (
    <div ref={pageRef} className="page-container">
      {/* Greeting & Compact Summary Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '14px',
          marginBottom: '22px',
        }}
      >
        <div>
          <span className="seal-stamp" style={{ marginBottom: '6px' }}>
            BẢNG ĐIỀU KHIỂN HỌC VIÊN
          </span>
          <h1 className="font-display" style={{ margin: '4px 0 2px', fontSize: '29px' }}>
            {user
              ? `Chào mừng trở lại, ${user.user_metadata?.display_name || user.email?.split('@')[0]}!`
              : 'Không Gian Học Tập Của Bạn'}
          </h1>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
            Chọn đầu sách đang theo học hoặc ôn tập nhanh từ vựng đến hạn hôm nay.
          </p>
        </div>

        {/* Clean 3-Metric Strip */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <div className="editorial-card" style={{ padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame size={16} color="var(--cinnabar)" />
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Chuỗi học</div>
              <div className="font-mono" style={{ fontWeight: 700, fontSize: '14px' }}>
                {state.streakDays} ngày
              </div>
            </div>
          </div>

          <div className="editorial-card" style={{ padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={16} color="var(--jade)" />
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Từ đã thuộc</div>
              <div className="font-mono" style={{ fontWeight: 700, fontSize: '14px' }}>
                {stats.masteredWords}/{stats.totalWords}
              </div>
            </div>
          </div>

          <div className="editorial-card" style={{ padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={16} color="var(--amber)" />
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Điểm tích luỹ</div>
              <div className="font-mono" style={{ fontWeight: 700, fontSize: '14px' }}>
                {state.xp} XP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK 1: TODAY'S FOCUS ("HÔM NAY HỌC GÌ?") */}
      <section className="grid-2" style={{ marginBottom: '28px' }}>
        {/* Left: Continue Current Lesson */}
        {stats.nextLesson && (
          <div
            className="editorial-card"
            style={{
              padding: '22px 24px',
              background: 'var(--bg-ink)',
              color: '#faf7f2',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div>
              <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#c8bfb2', marginBottom: '6px' }}>
                📖 Bài học tiếp theo đề xuất · {activeBook.titleVi}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', flexWrap: 'wrap' }}>
                <span className="seal-stamp seal-stamp-filled">
                  Bài {String(stats.nextLesson.id).padStart(2, '0')}
                </span>
                <h2 className="hanzi-serif" style={{ margin: 0, fontSize: '25px', color: '#fff' }}>
                  {stats.nextLesson.titleZh}
                </h2>
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '4px', color: '#ebe4d8' }}>
                {stats.nextLesson.titleVi}
              </div>
              <div style={{ fontSize: '13px', color: '#bdb4a6', marginTop: '6px' }}>
                Chặng {stats.nextLesson.unitId} · {stats.nextLesson.vocabulary.length} từ mới ·{' '}
                {stats.nextLesson.grammarPoints.length} điểm ngữ pháp · ~{stats.nextLesson.estimatedMinutes} phút
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link to={`/lesson/${stats.nextLesson.id}`} className="btn btn-primary">
                Học tiếp Bài {stats.nextLesson.id} ngay <ArrowRight size={15} />
              </Link>
              <Link
                to={`/courses/${activeBook.slug}`}
                className="btn btn-sm"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#faf7f2',
                  borderColor: 'rgba(255,255,255,0.2)',
                }}
              >
                Xem mục lục 15 bài
              </Link>
            </div>
          </div>
        )}

        {/* Right: Daily Vocab Review & Quick Practice */}
        <div
          className="editorial-card"
          style={{
            padding: '22px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--jade)', marginBottom: '6px' }}>
              ⚡ Ôn luyện từ vựng hàng ngày
            </div>
            <h2 className="font-display" style={{ margin: '0 0 6px', fontSize: '22px' }}>
              {stats.dueWords > 0
                ? `Bạn có ${stats.dueWords} thẻ từ đến hạn ôn tập SRS hôm nay`
                : 'Luyện phản xạ Trắc nghiệm & Gõ chữ Hán'}
            </h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              {stats.dueWords > 0
                ? 'Ôn lại đúng thời điểm giúp cố định từ vựng vào trí nhớ dài hạn theo thuật toán SM-2.'
                : 'Bạn đã hoàn tất các thẻ SRS đến hạn! Hãy thử sức với chế độ Trắc nghiệm 3 chiều hoặc Gõ chữ Hán / Pinyin.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Link to="/practice" className="btn btn-jade btn-sm">
              <Sparkles size={14} />{' '}
              {stats.dueWords > 0 ? `Ôn ngay ${stats.dueWords} thẻ SRS` : 'Mở Flashcard SRS'}
            </Link>
            <Link to="/vocabulary?mode=quiz" className="btn btn-outline btn-sm">
              <ListChecks size={14} /> Trắc nghiệm Từ vựng
            </Link>
            <Link to="/vocabulary?mode=typing" className="btn btn-outline btn-sm">
              <Keyboard size={14} /> Luyện gõ Chữ Hán
            </Link>
          </div>
        </div>
      </section>

      {/* BLOCK 2: TỦ SÁCH GIÁO TRÌNH (MY TEXTBOOK BOOKSHELF) */}
      <section style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Library size={18} color="var(--cinnabar)" />
          <h2 className="font-display" style={{ margin: 0, fontSize: '23px' }}>
            Tủ Sách Giáo Trình Của Tôi
          </h2>
        </div>

        {/* Active Published Book Featured Cleanly as ONE Cohesive Book Card */}
        <div
          className="editorial-card editorial-card-hover book-shelf-featured"
          style={{
            padding: '22px 26px',
            marginBottom: '18px',
            borderLeft: '4px solid var(--cinnabar)',
          }}
        >
          {/* Tactile Book Spine */}
          <Link
            to={`/courses/${activeBook.slug}`}
            data-gsap="book-cover"
            className="book-3d-spine"
            style={{
              height: '182px',
              borderRadius: '5px 12px 12px 5px',
              background: `linear-gradient(145deg, ${activeBook.coverPrimary} 0%, ${activeBook.coverSecondary} 100%)`,
              color: '#fffdf9',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderLeft: '5px solid rgba(255,255,255,0.24)',
              boxShadow: '-4px 6px 16px rgba(25,23,21,0.16)',
            }}
          >
            <span style={{ fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.06em', opacity: 0.85 }}>
              {activeBook.code}
            </span>
            <div>
              <div className="hanzi-serif" style={{ fontSize: '19px', lineHeight: 1.2 }}>
                {activeBook.titleZh}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, opacity: 0.92, marginTop: '2px' }}>
                {activeBook.titleVi}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '10.5px', opacity: 0.8 }}>{activeBook.lessonsCount} Bài</span>
              <span className="hanzi-serif" style={{ fontSize: '14px', fontWeight: 700 }}>
                {activeBook.sealChar}
              </span>
            </div>
          </Link>

          {/* Book Info & Single Clean Progress Summary */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span className="seal-stamp">{activeBook.code}</span>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'var(--jade-soft)',
                  color: 'var(--jade)',
                }}
              >
                Đang theo học · Hoàn thành {stats.completedLessons}/{activeBook.lessonsCount} bài
              </span>
            </div>

            <h3 className="font-display" style={{ margin: '0 0 4px', fontSize: '23px' }}>
              {activeBook.titleVi} ({activeBook.titleZh})
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)', maxWidth: '720px' }}>
              {activeBook.subtitleVi} — Được tổ chức gọn gàng thành 5 chặng tuần tự với đầy đủ 330 từ mới, 45 bài khoá phân vai và 44 điểm ngữ pháp.
            </p>

            <div style={{ maxWidth: '520px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                <span>Tiến độ làm chủ toàn sách</span>
                <span className="font-mono">{stats.hsk1Pct}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${stats.hsk1Pct}%` }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link to={`/courses/${activeBook.slug}`} className="btn btn-primary btn-sm">
                <BookMarked size={14} /> Mở sách & Mục lục 15 bài <ArrowRight size={14} />
              </Link>
              {stats.nextLesson && (
                <Link to={`/lesson/${stats.nextLesson.id}`} className="btn btn-outline btn-sm">
                  Vào thẳng Bài {stats.nextLesson.id}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Compact Shelf of Upcoming Textbooks */}
        <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
          Các đầu sách tiếp theo trong kệ giáo trình (Sẵn sàng mở rộng)
        </div>
        <div className="grid-3">
          {upcomingBooks.map((book) => (
            <div
              key={book.slug}
              className="editorial-card"
              style={{
                padding: '16px 18px',
                display: 'flex',
                gap: '14px',
                alignItems: 'center',
                background: 'var(--bg-paper)',
              }}
            >
              <div
                className="hanzi-serif"
                style={{
                  width: '48px',
                  height: '64px',
                  borderRadius: '3px 7px 7px 3px',
                  background: `linear-gradient(145deg, ${book.coverPrimary} 0%, ${book.coverSecondary} 100%)`,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0,
                  borderLeft: '3px solid rgba(255,255,255,0.25)',
                }}
              >
                {book.sealChar}
              </div>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {book.code} · {book.badgeVi}
                </div>
                <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '1px' }}>{book.titleVi}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Dự kiến: {book.lessonsCount} bài · ~{book.vocabCount} từ
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOCK 3: QUICK TOOLS & REFERENCE */}
      <section>
        <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
          Phòng Luyện Tập & Cẩm Nang Tra Cứu Nhanh
        </div>
        <div className="grid-4">
          <Link
            to="/vocabulary"
            className="editorial-card editorial-card-hover"
            style={{ padding: '16px 18px', display: 'block' }}
          >
            <Keyboard size={18} color="var(--cinnabar)" style={{ marginBottom: '8px' }} />
            <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Từ Điển, Trắc Nghiệm & Gõ Chữ</div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
              Tra cứu 330 từ, xem bút thuận, trắc nghiệm 3 chiều & gõ chữ Hán.
            </div>
          </Link>

          <Link
            to="/grammar"
            className="editorial-card editorial-card-hover"
            style={{ padding: '16px 18px', display: 'block' }}
          >
            <GraduationCap size={18} color="var(--indigo)" style={{ marginBottom: '8px' }} />
            <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Cẩm Nang 44 Ngữ Pháp</div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
              Công thức Lớp học Tiểu Ngữ & 6 cặp ngữ pháp người Việt hay nhầm.
            </div>
          </Link>

          <Link
            to="/practice"
            className="editorial-card editorial-card-hover"
            style={{ padding: '16px 18px', display: 'block' }}
          >
            <Sparkles size={18} color="var(--jade)" style={{ marginBottom: '8px' }} />
            <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Flashcard SRS & Đề Thi Thử</div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
              Ôn thẻ SM-2, luyện nghe âm chọn chữ, ghép câu & thi bấm giờ 15p.
            </div>
          </Link>

          <Link
            to="/foundation"
            className="editorial-card editorial-card-hover"
            style={{ padding: '16px 18px', display: 'block' }}
          >
            <Languages size={18} color="var(--amber)" style={{ marginBottom: '8px' }} />
            <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Ngữ Âm, Biến Điệu & Bút Thuận</div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
              4 thanh điệu, quy tắc biến điệu, 7 quy tắc viết chữ & nhân vật.
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};
