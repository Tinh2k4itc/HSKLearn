import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GitCompare,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ALL_GRAMMAR_POINTS, ALL_LESSONS } from '../data/curriculumIndex';
import { GRAMMAR_CONTRASTS } from '../data/foundationData';
import { GrammarCategory } from '../types/curriculum';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

const CATEGORY_LABELS: Record<GrammarCategory, string> = {
  'sentence-order': 'Trật tự câu & Các kiểu câu',
  'verbs-modals': 'Động từ, Động từ năng nguyện & Từ li hợp',
  particles: 'Trợ từ kết cấu, ngữ khí & động thái (的, 吗, 呢, 吧, 了)',
  'numbers-time-money': 'Con số, Lượng từ, Thời gian & Tiền tệ',
  'pronouns-questions': 'Đại từ & Đại từ nghi vấn (谁, 哪, 怎么, 怎么样)',
  'prepositions-space': 'Phương vị từ & Giới từ không gian (在)',
  clauses: 'Phó từ phạm vi & Câu ghép (都, 还/也)',
};

export const GrammarHubPage: React.FC = () => {
  const { state, toggleGrammarState } = useLearning();
  const [tab, setTab] = useState<'all-points' | 'contrasts'>('all-points');
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<GrammarCategory | 'all'>('all');
  const [lessonFilter, setLessonFilter] = useState<number | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(ALL_GRAMMAR_POINTS[0]?.id ?? null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useGsapPageReveal(pageRef, [tab, categoryFilter, lessonFilter]);

  const filteredPoints = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_GRAMMAR_POINTS.filter((gp) => {
      if (categoryFilter !== 'all' && gp.category !== categoryFilter) return false;
      if (lessonFilter !== 'all' && gp.lessonId !== lessonFilter) return false;
      if (!q) return true;
      return (
        gp.titleVi.toLowerCase().includes(q) ||
        gp.titleZh.toLowerCase().includes(q) ||
        gp.explanationVi.toLowerCase().includes(q) ||
        gp.summaryVi.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter, lessonFilter]);

  const understoodCount = ALL_GRAMMAR_POINTS.filter((g) => state.grammar[g.id]?.understood).length;
  const canUseCount = ALL_GRAMMAR_POINTS.filter((g) => state.grammar[g.id]?.canUse).length;

  return (
    <div ref={pageRef} className="page-container">
      {/* Header */}
      <div style={{ marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
          <span className="seal-stamp">LỚP HỌC CỦA TIỂU NGỮ · 小语讲堂</span>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600 }}>
            Đã hiểu: {understoodCount}/{ALL_GRAMMAR_POINTS.length} · Đã biết dùng: {canUseCount}/{ALL_GRAMMAR_POINTS.length}
          </span>
        </div>
        <h1 className="font-display" style={{ margin: '0 0 6px', fontSize: '30px' }}>
          Cẩm Nang Toàn Tập Ngữ Pháp HSK 1 (HSK 3.0)
        </h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14.5px' }}>
          Hệ thống hoá toàn bộ các chủ điểm ngữ pháp từ Bài 1 đến Bài 15 kèm công thức 3 chiều, phân tích chuyên sâu, bài tập mini và bảng đối chiếu các cặp từ dễ nhầm lẫn nhất.
        </p>
      </div>

      {/* Mode Switch */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          className={`btn ${tab === 'all-points' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('all-points')}
        >
          Toàn bộ {ALL_GRAMMAR_POINTS.length} Chủ điểm Ngữ pháp
        </button>
        <button
          className={`btn ${tab === 'contrasts' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('contrasts')}
        >
          <GitCompare size={15} /> 6 Cặp Ngữ pháp Dễ Nhầm Nhất (二/两 · 不/没 · 会/能/可以 · 了1/了2)
        </button>
      </div>

      {tab === 'all-points' ? (
        <>
          {/* Filter Bar */}
          <div
            className="editorial-card"
            style={{
              padding: '16px 20px',
              marginBottom: '20px',
              display: 'grid',
              gridTemplateColumns: 'minmax(220px, 1.4fr) minmax(220px, 1.2fr) minmax(160px, 0.8fr)',
              gap: '12px',
            }}
          >
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="input-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm kiếm điểm ngữ pháp (ví dụ: chữ 是, động từ 会, trợ từ 了, lượng từ)..."
              />
            </div>

            <select
              className="select-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as GrammarCategory | 'all')}
            >
              <option value="all">Tất cả nhóm chuyên đề ngữ pháp</option>
              {(Object.keys(CATEGORY_LABELS) as GrammarCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>

            <select
              className="select-filter"
              value={lessonFilter}
              onChange={(e) =>
                setLessonFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
            >
              <option value="all">Tất cả 15 bài</option>
              {ALL_LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  Bài {String(l.id).padStart(2, '0')}: {l.titleZh}
                </option>
              ))}
            </select>
          </div>

          {/* Accordion List of Grammar Points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filteredPoints.map((gp) => {
              const isOpen = expandedId === gp.id;
              const gs = state.grammar[gp.id];

              return (
                <div
                  key={gp.id}
                  className="editorial-card"
                  style={{
                    borderLeft: gs?.canUse
                      ? '4px solid var(--cinnabar)'
                      : gs?.understood
                      ? '4px solid var(--jade)'
                      : '4px solid var(--border-strong)',
                  }}
                >
                  <div
                    onClick={() => setExpandedId(isOpen ? null : gp.id)}
                    style={{
                      padding: '18px 22px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '14px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                        <span className="seal-stamp">Bài {String(gp.lessonId).padStart(2, '0')}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
                          {CATEGORY_LABELS[gp.category]}
                        </span>
                        {gs?.understood && (
                          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--jade)' }}>
                            ✓ Đã hiểu
                          </span>
                        )}
                        {gs?.canUse && (
                          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--cinnabar)' }}>
                            ★ Đã biết dùng
                          </span>
                        )}
                      </div>
                      <h3 className="font-display" style={{ margin: 0, fontSize: '20px' }}>
                        {gp.titleVi}{' '}
                        <span className="hanzi-sans" style={{ fontSize: '16px', color: 'var(--text-muted)', fontWeight: 500 }}>
                          ({gp.titleZh})
                        </span>
                      </h3>
                      <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                        {gp.summaryVi}
                      </div>
                    </div>

                    <div style={{ flexShrink: 0 }}>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 22px 22px',
                        borderTop: '1px solid var(--border-light)',
                        paddingTop: '18px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className={`btn btn-sm ${gs?.understood ? 'btn-jade' : 'btn-outline'}`}
                            onClick={() => toggleGrammarState(gp.id, 'understood')}
                          >
                            <CheckCircle2 size={14} /> Đã hiểu (理解)
                          </button>
                          <button
                            className={`btn btn-sm ${gs?.canUse ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => toggleGrammarState(gp.id, 'canUse')}
                          >
                            <Sparkles size={14} /> Đã biết dùng (会用)
                          </button>
                        </div>

                        <Link to={`/lesson/${gp.lessonId}`} className="btn btn-outline btn-sm">
                          Mở ngữ cảnh trong Bài {gp.lessonId} <ArrowRight size={13} />
                        </Link>
                      </div>

                      <p style={{ margin: '0 0 16px', fontSize: '14.5px', lineHeight: 1.65 }}>
                        {gp.explanationVi}
                      </p>

                      {gp.formulas.length > 0 && (
                        <div
                          style={{
                            border: '1px solid var(--border-strong)',
                            borderRadius: '8px',
                            overflowX: 'auto',
                            marginBottom: '16px',
                          }}
                        >
                          <table className="formula-table">
                            <thead>
                              <tr>
                                <th style={{ width: '130px' }}>Thể câu</th>
                                <th>Công thức</th>
                                <th>Ví dụ</th>
                              </tr>
                            </thead>
                            <tbody>
                              {gp.formulas.map((f, idx) => (
                                <tr key={idx}>
                                  <td style={{ fontWeight: 700, color: 'var(--cinnabar)' }}>{f.label}</td>
                                  <td>
                                    <code className="font-mono" style={{ fontSize: '13px', fontWeight: 600 }}>
                                      {f.pattern}
                                    </code>
                                  </td>
                                  <td>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                      <div>
                                        <span className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15.5px' }}>
                                          {f.exampleZh}
                                        </span>{' '}
                                        <TonePinyin pinyin={`(${f.examplePinyin})`} size={12.5} /> — {f.exampleVi}
                                      </div>
                                      <button className="btn btn-ghost btn-sm" onClick={() => speakChinese(f.exampleZh)}>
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

                      {gp.usageNotesVi.length > 0 && (
                        <div
                          style={{
                            padding: '12px 16px',
                            borderRadius: '8px',
                            background: 'var(--amber-soft)',
                            border: '1px solid var(--amber-border)',
                            marginBottom: '16px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '13px', color: 'var(--amber)', marginBottom: '5px' }}>
                            <AlertTriangle size={14} /> Lưu ý quan trọng & Lỗi thường gặp
                          </div>
                          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13.5px' }}>
                            {gp.usageNotesVi.map((n, idx) => (
                              <li key={idx} style={{ marginBottom: '3px' }}>
                                {n}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {gp.miniExercises.length > 0 && (
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--jade)', marginBottom: '8px' }}>
                            Bài tập kiểm tra nhanh
                          </div>
                          <ExerciseRunner exercises={gp.miniExercises} compact />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Contrast Matrix View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {GRAMMAR_CONTRASTS.map((pair) => (
            <div key={pair.id} className="editorial-card" style={{ padding: '22px 26px' }}>
              <h3 className="font-display" style={{ margin: '0 0 4px', fontSize: '22px' }}>
                {pair.title}
              </h3>
              <p style={{ margin: '0 0 16px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {pair.subtitle}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${pair.items.length}, minmax(0, 1fr))`,
                  gap: '14px',
                  marginBottom: '14px',
                }}
              >
                {pair.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '15px 16px',
                      borderRadius: '8px',
                      background: 'var(--bg-paper)',
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <div
                      className="hanzi-serif"
                      style={{ fontSize: '20px', color: 'var(--cinnabar)', marginBottom: '6px' }}
                    >
                      {item.term}
                    </div>
                    <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: 'var(--text-ink)' }}>
                      {item.usage}
                    </p>
                    <div
                      style={{
                        padding: '9px 11px',
                        borderRadius: '6px',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <div>
                        <div className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15px' }}>
                          {item.exampleZh}
                        </div>
                        <TonePinyin pinyin={item.examplePinyin} size={12} />
                        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                          {item.exampleVi}
                        </div>
                      </div>
                      {!/Đối chiếu/.test(item.exampleZh) && (
                        <button className="btn btn-ghost btn-sm" onClick={() => speakChinese(item.exampleZh)}>
                          <Volume2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  background: 'var(--cinnabar-soft)',
                  border: '1px solid var(--cinnabar-border)',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  color: 'var(--cinnabar)',
                }}
              >
                ⚠️ Bẫy sai kinh điển cần tránh: {pair.pitfallVi}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
