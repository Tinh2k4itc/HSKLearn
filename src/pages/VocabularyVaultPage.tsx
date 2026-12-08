import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Keyboard,
  ListChecks,
  Pencil,
  Search,
  Volume2,
} from 'lucide-react';
import { ALL_LESSONS, ALL_VOCABULARY } from '../data/curriculumIndex';
import { POS_LABELS } from '../data/foundationData';
import { PartOfSpeechCode, VocabItem } from '../types/curriculum';
import { useLearning } from '../context/LearningContext';
import { TonePinyin } from '../components/TonePinyin';
import { MizigeCanvasModal } from '../components/MizigeCanvasModal';
import { VocabPracticeArena } from '../components/VocabPracticeArena';
import { speakChinese } from '../utils/speech';
import { useGsapPageReveal } from '../utils/gsapSetup';

function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const VocabularyVaultPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');

  const { state, toggleWordMasteredQuick, toggleWordBookmark } = useLearning();
  const [viewMode, setViewMode] = useState<'browse' | 'quiz' | 'typing'>(
    modeParam === 'quiz' ? 'quiz' : modeParam === 'typing' ? 'typing' : 'browse'
  );
  const [query, setQuery] = useState('');
  const [lessonFilter, setLessonFilter] = useState<number | 'all'>('all');
  const [posFilter, setPosFilter] = useState<PartOfSpeechCode | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'new' | 'learning' | 'mastered' | 'bookmarked' | 'extra'
  >('all');
  const [inspectWord, setInspectWord] = useState<VocabItem | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(36);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useGsapPageReveal(pageRef, [viewMode, lessonFilter, posFilter, statusFilter]);

  useEffect(() => {
    setVisibleLimit(36);
  }, [query, lessonFilter, posFilter, statusFilter, viewMode]);

  useEffect(() => {
    if (modeParam === 'quiz' || modeParam === 'typing') {
      setViewMode(modeParam);
    }
  }, [modeParam]);

  const switchMode = (next: 'browse' | 'quiz' | 'typing') => {
    setViewMode(next);
    if (next === 'browse') {
      searchParams.delete('mode');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ mode: next }, { replace: true });
    }
  };

  const availablePos = useMemo(() => {
    const set = new Set<PartOfSpeechCode>();
    ALL_VOCABULARY.forEach((w) => set.add(w.pos));
    return Array.from(set);
  }, []);

  const filteredWords = useMemo(() => {
    const qRaw = query.trim().toLowerCase();
    const qNorm = normalizeSearch(query);

    return ALL_VOCABULARY.filter((w) => {
      if (lessonFilter !== 'all' && w.lessonId !== lessonFilter) return false;
      if (posFilter !== 'all' && w.pos !== posFilter) return false;

      const wp = state.words[w.id];
      const status = wp?.status ?? 'new';
      if (statusFilter === 'mastered' && status !== 'mastered') return false;
      if (statusFilter === 'learning' && status !== 'learning') return false;
      if (statusFilter === 'new' && status !== 'new') return false;
      if (statusFilter === 'bookmarked' && !wp?.bookmarked) return false;
      if (statusFilter === 'extra' && !w.isExtra) return false;

      if (!qRaw) return true;
      return (
        w.hanzi.includes(qRaw) ||
        w.pinyin.toLowerCase().includes(qRaw) ||
        w.pinyinPlain.toLowerCase().includes(qNorm) ||
        w.pinyinPlain.replace(/\s+/g, '').includes(qNorm.replace(/\s+/g, '')) ||
        w.meaningVi.toLowerCase().includes(qRaw) ||
        normalizeSearch(w.meaningVi).includes(qNorm) ||
        (w.hanViet && normalizeSearch(w.hanViet).includes(qNorm))
      );
    });
  }, [query, lessonFilter, posFilter, statusFilter, state.words]);

  const masteredTotal = ALL_VOCABULARY.filter(
    (w) => state.words[w.id]?.status === 'mastered'
  ).length;

  const visibleWords = useMemo(
    () => filteredWords.slice(0, visibleLimit),
    [filteredWords, visibleLimit]
  );

  // Mobile-friendly progressive IntersectionObserver list loading (avoids mounting 330 cards at once)
  useEffect(() => {
    if (viewMode !== 'browse' || visibleLimit >= filteredWords.length) return;
    const node = loadMoreRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleLimit((prev) => Math.min(filteredWords.length, prev + 36));
        }
      },
      { rootMargin: '280px' }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [viewMode, visibleLimit, filteredWords.length]);

  return (
    <div ref={pageRef} className="page-container">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span className="seal-stamp">TỪ ĐIỂN & LUYỆN TỪ · 词语表</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600 }}>
              Đã thuộc {masteredTotal} / {ALL_VOCABULARY.length} mục từ
            </span>
          </div>
          <h1 className="font-display" style={{ margin: '0 0 4px', fontSize: '30px' }}>
            Kho Từ Vựng, Trắc Nghiệm & Gõ Chữ
          </h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
            Lọc nhóm từ theo bài học hoặc trạng thái bên dưới, sau đó chuyển ngay sang chế độ Trắc nghiệm hoặc Gõ chữ Hán / Pinyin.
          </p>
        </div>

        {/* 3 View Mode Switcher */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            className={`btn ${viewMode === 'browse' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => switchMode('browse')}
          >
            <BookOpen size={15} /> Tra cứu thẻ từ
          </button>
          <button
            className={`btn ${viewMode === 'quiz' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => switchMode('quiz')}
          >
            <ListChecks size={15} /> Trắc nghiệm ({filteredWords.length})
          </button>
          <button
            className={`btn ${viewMode === 'typing' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => switchMode('typing')}
          >
            <Keyboard size={15} /> Luyện gõ chữ ({filteredWords.length})
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="editorial-card filter-bar-4"
        style={{
          padding: '15px 18px',
          marginBottom: '20px',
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
            placeholder="Tìm chữ Hán, Pinyin không dấu, Hán-Việt, nghĩa Việt..."
          />
        </div>

        <select
          className="select-filter"
          value={lessonFilter}
          onChange={(e) =>
            setLessonFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
          }
        >
          <option value="all">Tất cả 15 bài học</option>
          {ALL_LESSONS.map((l) => (
            <option key={l.id} value={l.id}>
              Bài {String(l.id).padStart(2, '0')}: {l.titleZh}
            </option>
          ))}
        </select>

        <select
          className="select-filter"
          value={posFilter}
          onChange={(e) => setPosFilter(e.target.value as PartOfSpeechCode | 'all')}
        >
          <option value="all">Mọi từ loại ({availablePos.length})</option>
          {availablePos.map((pos) => (
            <option key={pos} value={pos}>
              {pos} — {POS_LABELS[pos]?.vi ?? pos}
            </option>
          ))}
        </select>

        <select
          className="select-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
        >
          <option value="all">Mọi trạng thái ({ALL_VOCABULARY.length})</option>
          <option value="new">Chưa học</option>
          <option value="learning">Đang ôn tập</option>
          <option value="mastered">Đã thuộc lòng</option>
          <option value="bookmarked">Sổ từ khó đã lưu ⭐</option>
          <option value="extra">Từ mở rộng vượt khung (★)</option>
        </select>
      </div>

      {viewMode !== 'browse' ? (
        <VocabPracticeArena
          words={filteredWords}
          initialMode={viewMode === 'typing' ? 'typing' : 'quiz'}
          deckKey={`vault-${lessonFilter}-${posFilter}-${statusFilter}-${query.trim()}`}
          scopeLabel={
            lessonFilter === 'all'
              ? 'Danh sách từ đang lọc'
              : `Bài ${String(lessonFilter).padStart(2, '0')}`
          }
        />
      ) : (
        <>
          <div
            style={{
              marginBottom: '12px',
              fontSize: '13px',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            Hiển thị {filteredWords.length} từ vựng phù hợp (Nhấn vào ô chữ để xem bút thuận & tập viết)
          </div>

          <div className="grid-3">
            {visibleWords.map((word) => {
              const wp = state.words[word.id];
              const mastered = wp?.status === 'mastered';
              const bookmarked = wp?.bookmarked ?? false;

              return (
                <div
                  key={word.id}
                  className="editorial-card editorial-card-hover"
                  style={{
                    padding: '16px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px',
                    borderTop: mastered
                      ? '3px solid var(--jade)'
                      : bookmarked
                      ? '3px solid var(--amber)'
                      : '3px solid transparent',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <button
                          onClick={() => setInspectWord(word)}
                          className="mizige-box hanzi-serif"
                          style={{
                            minWidth: word.hanzi.length > 2 ? '82px' : '60px',
                            height: '60px',
                            padding: '0 8px',
                            fontSize:
                              word.hanzi.length > 3
                                ? '18px'
                                : word.hanzi.length > 2
                                ? '21px'
                                : '27px',
                            cursor: 'pointer',
                            color: 'var(--text-ink)',
                          }}
                        >
                          {word.hanzi}
                        </button>

                        <div>
                          <div
                            style={{
                              display: 'flex',
                              gap: '6px',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                            }}
                          >
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                color: 'var(--cinnabar)',
                              }}
                            >
                              Bài {word.lessonId}
                            </span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                              · {word.pos}
                            </span>
                            {word.isExtra && (
                              <span
                                style={{
                                  fontSize: '11px',
                                  color: 'var(--amber)',
                                  fontWeight: 700,
                                }}
                              >
                                ★
                              </span>
                            )}
                          </div>
                          <TonePinyin pinyin={word.pinyin} tones={word.tones} size={15} />
                          <div style={{ fontWeight: 600, fontSize: '14.5px', marginTop: '2px' }}>
                            {word.meaningVi}
                          </div>
                        </div>
                      </div>

                      <button
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '5px' }}
                        onClick={() => speakChinese(word.hanzi)}
                        title="Nghe phát âm"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        marginTop: '10px',
                        padding: '7px 10px',
                        borderRadius: '6px',
                        background: 'var(--bg-paper)',
                        fontSize: '12.5px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span
                        className="hanzi-sans"
                        style={{ fontWeight: 600, color: 'var(--text-ink)' }}
                      >
                        {word.example.hanzi}
                      </span>{' '}
                      — {word.example.meaningVi}
                    </div>
                  </div>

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
                      style={{ paddingLeft: 0, fontSize: '12px', color: 'var(--cinnabar)' }}
                      onClick={() => setInspectWord(word)}
                    >
                      <Pencil size={13} /> Bút thuận & Chi tiết
                    </button>

                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button
                        className={`btn btn-sm ${bookmarked ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '4px 8px' }}
                        onClick={() => toggleWordBookmark(word.id)}
                      >
                        <Bookmark size={12} />
                      </button>
                      <button
                        className={`btn btn-sm ${mastered ? 'btn-jade' : 'btn-outline'}`}
                        style={{ padding: '4px 8px' }}
                        onClick={() => toggleWordMasteredQuick(word.id)}
                      >
                        <CheckCircle2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {visibleLimit < filteredWords.length && (
            <div
              ref={loadMoreRef}
              style={{ textAlign: 'center', padding: '24px 0 8px' }}
            >
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  setVisibleLimit((prev) => Math.min(filteredWords.length, prev + 36))
                }
              >
                Hiển thị thêm ({visibleLimit} / {filteredWords.length} từ)
              </button>
            </div>
          )}
        </>
      )}

      <MizigeCanvasModal word={inspectWord} onClose={() => setInspectWord(null)} />
    </div>
  );
};
