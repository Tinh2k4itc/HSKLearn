import React, { useRef } from 'react';
import { Volume2 } from 'lucide-react';
import {
  CLASSROOM_PHRASES,
  STROKE_RULES,
  TEXTBOOK_CHARACTERS,
  TONE_GUIDE,
  TONE_SANDHI_RULES,
} from '../data/foundationData';
import { TonePinyin } from '../components/TonePinyin';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

export const FoundationPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useGsapPageReveal(pageRef, []);

  return (
    <div ref={pageRef} className="page-container">
      {/* Header */}
      <div style={{ marginBottom: '26px' }}>
        <span className="seal-stamp" style={{ marginBottom: '6px' }}>
          NỀN TẢNG NHẬP MÔN · 语音与汉字基础
        </span>
        <h1 className="font-display" style={{ margin: '4px 0 6px', fontSize: '30px' }}>
          Hệ Thống Thanh Điệu, Biến Điệu, Quy Tắc Bút Thuận & Nhân Vật
        </h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14.5px' }}>
          Tổng hợp toàn bộ kiến thức nền tảng trước khi bước vào 15 bài học: 4 thanh điệu + thanh nhẹ, 3 quy tắc biến điệu bắt buộc, 7 quy tắc viết chữ Hán, mẫu câu giao tiếp lớp học và hệ thống nhân vật xuyên suốt sách.
        </p>
      </div>

      {/* Section 1: 4 Tones + Neutral Tone */}
      <section style={{ marginBottom: '32px' }}>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '23px' }}>
          1. Bốn Thanh Điệu Chính & Thanh Nhẹ Trong Tiếng Trung
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))',
            gap: '14px',
          }}
        >
          {TONE_GUIDE.map((t) => (
            <div
              key={t.tone}
              className="editorial-card"
              style={{ padding: '18px', borderTop: `3px solid ${t.color}` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontWeight: 700, fontSize: '14px', color: t.color }}>{t.nameVi}</span>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => speakChinese(t.sampleZh, { rate: 0.78 })}
                >
                  <Volume2 size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <div className="mizige-box hanzi-serif" style={{ width: '56px', height: '56px', fontSize: '28px' }}>
                  {t.sampleZh}
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, color: t.color }}>
                    {t.samplePinyin}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Nghĩa: {t.sampleVi}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{t.pitch}</div>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {t.tipVi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Tone Sandhi Rules */}
      <section style={{ marginBottom: '32px' }}>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '23px' }}>
          2. Ba Quy Tắc Biến Điệu Cốt Lõi Cần Thuộc Lòng
        </h2>
        <div className="grid-3">
          {TONE_SANDHI_RULES.map((rule, idx) => (
            <div key={idx} className="editorial-card" style={{ padding: '20px' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '15.5px', color: 'var(--cinnabar)' }}>
                {rule.title}
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {rule.explanation}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {rule.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    onClick={() => speakChinese(ex.zh)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      background: 'var(--bg-paper)',
                      border: '1px solid var(--border-light)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <span className="hanzi-sans" style={{ fontWeight: 600, fontSize: '16px' }}>
                        {ex.zh}
                      </span>{' '}
                      <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        [{ex.written} → đọc: <strong style={{ color: 'var(--jade)' }}>{ex.spoken}</strong>]
                      </span>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>{ex.vi}</div>
                    </div>
                    <Volume2 size={14} color="var(--cinnabar)" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 7 Stroke Order Rules */}
      <section style={{ marginBottom: '32px' }}>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '23px' }}>
          3. Bảy Quy Tắc Bút Thuận Viết Chữ Hán Chuẩn
        </h2>
        <div className="grid-2">
          {STROKE_RULES.map((s, idx) => (
            <div
              key={idx}
              className="editorial-card"
              style={{
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>{s.rule}</div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{s.detail}</div>
              </div>
              <div
                className="mizige-box hanzi-serif"
                style={{ minWidth: '88px', height: '52px', padding: '0 10px', fontSize: '18px', flexShrink: 0 }}
              >
                {s.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Classroom Expressions (课堂用语) */}
      <section style={{ marginBottom: '32px' }}>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '23px' }}>
          4. Mẫu Câu Thường Dùng Trong Lớp Học (课堂用语 · Trang VIII)
        </h2>
        <div className="grid-2">
          {CLASSROOM_PHRASES.map((p, idx) => (
            <div
              key={idx}
              onClick={() => speakChinese(p.hanzi)}
              className="editorial-card editorial-card-hover"
              style={{
                padding: '14px 18px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '1px 7px',
                    borderRadius: '4px',
                    background: p.role === 'teacher' ? 'var(--cinnabar-soft)' : 'var(--jade-soft)',
                    color: p.role === 'teacher' ? 'var(--cinnabar)' : 'var(--jade)',
                  }}
                >
                  {p.role === 'teacher' ? 'Giáo viên nói' : 'Học sinh nói'}
                </span>
                <div className="hanzi-sans" style={{ fontSize: '18px', fontWeight: 600, marginTop: '4px' }}>
                  {p.hanzi}
                </div>
                <TonePinyin pinyin={p.pinyin} size={13} />
                <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>{p.meaningVi}</div>
              </div>
              <Volume2 size={16} color="var(--cinnabar)" />
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Textbook Character Cast */}
      <section>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '23px' }}>
          5. Hệ Thống Nhân Vật Xuyên Suốt Giáo Trình New HSK 1 (Trang VI–VII)
        </h2>
        <div className="grid-3">
          {TEXTBOOK_CHARACTERS.map((ch) => (
            <div key={ch.id} className="editorial-card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: ch.badgeColor,
                    color: '#fff',
                    fontFamily: 'var(--font-hanzi-serif)',
                    fontSize: '20px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {ch.avatarText}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '15.5px' }}>{ch.nameVi}</span>
                    <span className="hanzi-sans" style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                      ({ch.nameZh})
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--cinnabar)', fontWeight: 600 }}>
                    {ch.roleVi}
                  </div>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {ch.bioVi}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
