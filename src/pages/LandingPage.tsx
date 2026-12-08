import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Cloud,
  GraduationCap,
  Keyboard,
  Library,
  Mic,
  Pencil,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import { ALL_LESSONS } from '../data/curriculumIndex';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

export const LandingPage: React.FC = () => {
  const { state } = useLearning();
  const landingRef = useRef<HTMLDivElement | null>(null);
  useGsapPageReveal(landingRef, []);
  const hasProgress =
    Object.keys(state.words).length > 0 || Object.keys(state.lessons).length > 0;
  const nextLesson =
    ALL_LESSONS.find((l) => !state.lessons[l.id]?.completed) ?? ALL_LESSONS[0];

  return (
    <div ref={landingRef}>
      {/* HERO SECTION */}
      <section
        style={{
          background: 'var(--bg-ink)',
          color: 'var(--text-on-dark)',
          borderBottom: '1px solid #2b2722',
          padding: '64px 24px 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="landing-hero-grid">
          {/* Left Copy */}
          <div data-gsap="hero">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="seal-stamp seal-stamp-filled">HÁN NGỮ THƯ PHÒNG · HSK 3.0</span>
              <span style={{ fontSize: '13px', color: '#c8bfb2', fontWeight: 500 }}>
                Nền tảng học sâu Tiếng Trung theo từng đầu sách giáo trình chuẩn
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                margin: '0 0 16px',
                fontSize: 'clamp(32px, 4vw, 48px)',
                lineHeight: 1.14,
                fontWeight: 700,
                color: '#faf7f2',
              }}
            >
              Học Tiếng Trung Bài Bản Như Đọc Sách Quý, Tương Tác Sâu Từng Chữ
            </h1>

            <p
              style={{
                margin: '0 0 28px',
                fontSize: '16px',
                lineHeight: 1.65,
                color: '#d4cdc2',
                maxWidth: '620px',
              }}
            >
              Mỗi bộ giáo trình được số hoá trọn vẹn thành chu trình 5 bước khép kín: Bút thuận ô Mễ tự cách, Trắc nghiệm & Gõ chữ Hán, Hội thoại phân vai có AI chấm phát âm qua Micro, Ngữ pháp chuyên sâu và Ôn tập ngắt quãng SM-2 đồng bộ đám mây.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '26px' }}>
              <Link
                to="/dashboard"
                className="btn btn-primary"
                style={{ padding: '12px 22px', fontSize: '15px' }}
              >
                {hasProgress ? 'Vào Tủ sách & Học tiếp' : 'Bắt đầu học miễn phí'}
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/courses/new-hsk-1"
                className="btn"
                style={{
                  padding: '12px 20px',
                  fontSize: '14.5px',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#faf7f2',
                  borderColor: 'rgba(255,255,255,0.2)',
                }}
              >
                <BookMarked size={16} /> Xem sách Giáo trình New HSK 1
              </Link>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '22px',
                flexWrap: 'wrap',
                fontSize: '13px',
                color: '#bdb4a6',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} color="#349184" /> Chuẩn khung HSK 3.0 (3 bậc 9 cấp)
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} color="#349184" /> Kiến trúc đa giáo trình mở rộng
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={14} color="#349184" /> Đồng bộ Cloud đa thiết bị
              </span>
            </div>
          </div>

          {/* Right Interactive Specimen Preview Card */}
          <div
            data-gsap="hero"
            style={{
              background: '#faf7f2',
              color: 'var(--text-ink)',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid var(--border-strong)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="seal-stamp">TRẢI NGHIỆM THẺ TỪ MẪU</span>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => speakChinese('你好！我是中国人。')}
              >
                <Volume2 size={14} /> Nghe phát âm mẫu
              </button>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
              <div
                className="mizige-box hanzi-serif"
                style={{ width: '88px', height: '88px', fontSize: '36px', flexShrink: 0 }}
              >
                你好
              </div>
              <div>
                <TonePinyin pinyin="nǐ hǎo" tones={[3, 3]} size={18} />
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--cinnabar)', marginTop: '2px' }}>
                  ÂM HÁN VIỆT: NHĨ HẢO · BIẾN ĐIỆU 3+3 → 2+3
                </div>
                <div style={{ fontSize: '17px', fontWeight: 700, marginTop: '4px' }}>
                  xin chào, chào bạn
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                background: 'var(--bg-subtle)',
                fontSize: '13px',
                marginBottom: '16px',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: '4px', color: 'var(--jade)' }}>
                ✓ Tích hợp đủ 4 kỹ năng trong mỗi bài học:
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Viết nét Mễ tự cách · Trắc nghiệm 3 chiều · Gõ chữ Hán / Pinyin · Đóng vai Micro AI
              </div>
            </div>

            {nextLesson && (
              <Link
                to={`/lesson/${nextLesson.id}`}
                className="btn btn-jade"
                style={{ width: '100%' }}
              >
                Học thử ngay Bài {nextLesson.id}: {nextLesson.titleZh} <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* MULTI-BOOK CURRICULUM LIBRARY SECTION */}
      <section className="page-container" style={{ paddingBottom: '36px' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Library size={17} color="var(--cinnabar)" />
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--cinnabar)' }}>
                Tủ Sách Giáo Trình Chính Thống
              </span>
            </div>
            <h2 className="font-display" style={{ margin: 0, fontSize: '30px' }}>
              Hệ Thống Đầu Sách Theo Lộ Trình Từ Sơ Cấp Đến Chuyên Sâu
            </h2>
          </div>
          <Link to="/dashboard" className="btn btn-outline btn-sm">
            Mở Tủ sách cá nhân <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid-4">
          {COURSES_CATALOG.map((book) => {
            const isReady = book.status === 'published';
            return (
              <div
                key={book.slug}
                className="editorial-card editorial-card-hover"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                  opacity: isReady ? 1 : 0.88,
                }}
              >
                <div>
                  {/* Mini Tactile Book Cover */}
                  <div
                    data-gsap="book-cover"
                    className="book-3d-spine"
                    style={{
                      height: '154px',
                      borderRadius: '5px 12px 12px 5px',
                      background: `linear-gradient(145deg, ${book.coverPrimary} 0%, ${book.coverSecondary} 100%)`,
                      color: '#fffdf9',
                      padding: '14px',
                      marginBottom: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderLeft: '5px solid rgba(255,255,255,0.22)',
                      boxShadow: '0 6px 16px rgba(25,23,21,0.12)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', opacity: 0.85 }}>
                        {book.code}
                      </span>
                      <span
                        className="hanzi-serif"
                        style={{
                          fontSize: '13px',
                          padding: '1px 6px',
                          border: '1px solid rgba(255,255,255,0.4)',
                          borderRadius: '3px',
                        }}
                      >
                        {book.sealChar}
                      </span>
                    </div>
                    <div>
                      <div className="hanzi-serif" style={{ fontSize: '20px', lineHeight: 1.2 }}>
                        {book.titleZh}
                      </div>
                      <div style={{ fontSize: '12.5px', opacity: 0.9, fontWeight: 600 }}>
                        {book.titleVi}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      marginBottom: '8px',
                      background: isReady ? 'var(--jade-soft)' : 'var(--bg-subtle)',
                      color: isReady ? 'var(--jade)' : 'var(--text-muted)',
                    }}
                  >
                    {book.badgeVi}
                  </span>

                  <h3 className="font-display" style={{ margin: '0 0 6px', fontSize: '19px' }}>
                    {book.titleVi}
                  </h3>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {book.subtitleVi}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      paddingTop: '10px',
                      borderTop: '1px solid var(--border-light)',
                      marginBottom: '12px',
                    }}
                  >
                    {book.lessonsCount} bài · ~{book.vocabCount} từ · {book.grammarCount} ngữ pháp
                  </div>

                  {isReady ? (
                    <Link
                      to={`/courses/${book.slug}`}
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%' }}
                    >
                      Mở sách học ngay <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <button className="btn btn-outline btn-sm" disabled style={{ width: '100%' }}>
                      Chờ tải giáo trình lên
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CORE CAPABILITIES BENTO */}
      <section className="page-container" style={{ paddingTop: '12px' }}>
        <div
          className="editorial-card"
          style={{ padding: '32px', background: 'var(--bg-elevated)' }}
        >
          <div style={{ maxWidth: '680px', marginBottom: '24px' }}>
            <span className="seal-stamp" style={{ marginBottom: '8px' }}>
              CÔNG NGHỆ SƯ PHẠM CHUYÊN SÂU
            </span>
            <h2 className="font-display" style={{ margin: '6px 0 6px', fontSize: '28px' }}>
              Thiết Kế Để Nhớ Thật, Viết Được, Nói Chuẩn — Không Học Vẹt
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14.5px' }}>
              Từng tính năng đều giải quyết trực diện các điểm nghẽn lớn nhất của người Việt khi tự học tiếng Trung.
            </p>
          </div>

          <div className="grid-3">
            {[
              {
                icon: <Pencil size={18} color="var(--cinnabar)" />,
                title: 'Bút Thuận Động & Tập Đồ Nét Mễ Tự Cách',
                desc: 'Xem từng nét viết chữ Hán trực quan và tự tay luyện viết trực tiếp trên ô lưới 米字格 kèm chiết tự bộ thủ và âm Hán-Việt.',
              },
              {
                icon: <Keyboard size={18} color="var(--jade)" />,
                title: 'Trắc Nghiệm 3 Chiều & Luyện Gõ Chữ Hán / Pinyin',
                desc: 'Kiểm tra phản xạ Chữ Hán ↔ Nghĩa Việt ↔ Pinyin và rèn kỹ năng gõ bộ gõ IME tiếng Trung hoặc gõ chính tả qua âm thanh.',
              },
              {
                icon: <Mic size={18} color="var(--cinnabar)" />,
                title: 'Đóng Vai Hội Thoại & Chấm Phát Âm Micro AI',
                desc: 'Che lời nhân vật trong 45 bài khoá để tự đóng vai, đọc trực tiếp vào Micro và nhận phân tích xanh/đỏ từng chữ Hán.',
              },
              {
                icon: <GraduationCap size={18} color="var(--indigo)" />,
                title: 'Lớp Học Ngữ Pháp Tiểu Ngữ & Bẫy Sai Người Việt',
                desc: 'Hệ thống công thức khẳng định - phủ định - nghi vấn rõ ràng, chỉ rõ các lỗi dịch ngược từ tiếng Việt và bài tập kiểm tra tại chỗ.',
              },
              {
                icon: <Sparkles size={18} color="var(--amber)" />,
                title: 'Thuật Toán Lặp Lại Ngắt Quãng SM-2 & Đề Thi Thử',
                desc: 'Tự động tính thời điểm vàng để nhắc ôn trước khi quên, kết hợp luyện ghép câu ngữ pháp và đề thi thử bấm giờ 15 phút.',
              },
              {
                icon: <Cloud size={18} color="var(--jade)" />,
                title: 'Đồng Bộ Đám Mây Đa Thiết Bị (Supabase Cloud)',
                desc: 'Học trên máy tính, ôn tiếp Flashcard trên điện thoại — tiến độ từ vựng, ngữ pháp và điểm luyện nói đồng bộ an toàn theo thời gian thực.',
              },
            ].map((feat, idx) => (
              <div
                key={idx}
                style={{
                  padding: '18px 20px',
                  borderRadius: '10px',
                  background: 'var(--bg-paper)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <div style={{ marginBottom: '10px' }}>{feat.icon}</div>
                <h3 style={{ margin: '0 0 6px', fontSize: '15.5px', fontWeight: 700 }}>
                  {feat.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
