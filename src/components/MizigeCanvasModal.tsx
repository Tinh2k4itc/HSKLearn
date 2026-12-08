import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  Bookmark,
  CheckCircle2,
  Eraser,
  Pencil,
  Play,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { VocabItem } from '../types/curriculum';
import { POS_LABELS } from '../data/foundationData';
import { speakChinese } from '../utils/speech';
import { TonePinyin } from './TonePinyin';
import { PronunciationCoach } from './PronunciationCoach';
import { useLearning } from '../context/LearningContext';
import { gsap, prefersReducedMotion, useGSAP } from '../utils/gsapSetup';

interface MizigeCanvasModalProps {
  word: VocabItem | null;
  onClose: () => void;
}

function extractChineseChars(str: string): string[] {
  return Array.from(str).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
}

export const MizigeCanvasModal: React.FC<MizigeCanvasModalProps> = ({ word, onClose }) => {
  const { state, toggleWordMasteredQuick, toggleWordBookmark } = useLearning();
  const chars = word ? extractChineseChars(word.hanzi) : [];
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [mode, setMode] = useState<'stroke' | 'freehand'>('stroke');
  const [strokeQuizStatus, setStrokeQuizStatus] = useState<string>('');

  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerInstanceRef = useRef<HanziWriter | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!word || prefersReducedMotion()) return;
      if (backdropRef.current) {
        gsap.fromTo(backdropRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'power2.out' });
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { y: 20, scale: 0.94, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.34, ease: 'back.out(1.35)' }
        );
      }
    },
    { scope: backdropRef, dependencies: [word?.id] }
  );

  useEffect(() => {
    setSelectedCharIdx(0);
    setStrokeQuizStatus('');
  }, [word?.id]);

  const activeChar = chars[selectedCharIdx] ?? chars[0] ?? '';

  // Initialize HanziWriter when in stroke mode
  useEffect(() => {
    if (!word || mode !== 'stroke' || !activeChar || !writerContainerRef.current) return;

    writerContainerRef.current.innerHTML = '';
    setStrokeQuizStatus('');

    try {
      const writer = HanziWriter.create(writerContainerRef.current, activeChar, {
        width: 210,
        height: 210,
        padding: 14,
        showOutline: true,
        strokeAnimationSpeed: 1.1,
        delayBetweenStrokes: 220,
        strokeColor: '#191715',
        radicalColor: '#c4372b',
        outlineColor: '#e2dad0',
        drawingColor: '#c4372b',
        drawingWidth: 18,
      });
      writerInstanceRef.current = writer;
    } catch {
      writerInstanceRef.current = null;
    }

    return () => {
      writerInstanceRef.current = null;
    };
  }, [word?.id, activeChar, mode]);

  // Initialize Freehand Canvas when in freehand mode
  useEffect(() => {
    if (!word || mode !== 'freehand' || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  }, [word?.id, activeChar, mode]);

  if (!word) return null;

  const progress = state.words[word.id];
  const isMastered = progress?.status === 'mastered';
  const isBookmarked = progress?.bookmarked ?? false;
  const posInfo = POS_LABELS[word.pos] ?? { zh: '', vi: word.pos };

  const handleAnimate = () => {
    setStrokeQuizStatus('');
    writerInstanceRef.current?.animateCharacter();
  };

  const handleStrokeQuiz = () => {
    if (!writerInstanceRef.current) return;
    setStrokeQuizStatus('Hãy dùng chuột hoặc ngón tay viết từng nét theo đúng bút thuận...');
    writerInstanceRef.current.quiz({
      onMistake: () => {
        setStrokeQuizStatus('Chưa đúng nét! Hãy nhìn nét gợi ý màu đỏ nhạt.');
      },
      onCorrectStroke: (data) => {
        setStrokeQuizStatus(`Chính xác! Còn ${data.strokesRemaining} nét nữa.`);
      },
      onComplete: (summary) => {
        setStrokeQuizStatus(
          `Hoàn thành xuất sắc chữ "${activeChar}"! (Số lần nhầm: ${summary.totalMistakes})`
        );
      },
    });
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const startFreehand = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    ctx.strokeStyle = '#191715';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const moveFreehand = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endFreehand = () => {
    isDrawingRef.current = false;
  };

  const clearFreehand = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div ref={backdropRef} className="modal-backdrop" onClick={onClose}>
      <div ref={panelRef} className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Top Bar */}
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-elevated)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="seal-stamp">Bài {String(word.lessonId).padStart(2, '0')}</span>
            <span
              style={{
                fontSize: '12.5px',
                padding: '2px 9px',
                borderRadius: '4px',
                background: 'var(--bg-subtle)',
                fontWeight: 600,
              }}
            >
              {word.pos} · {posInfo.vi}
            </span>
            {word.isExtra && (
              <span
                style={{
                  fontSize: '12px',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  background: 'var(--amber-soft)',
                  color: 'var(--amber)',
                  fontWeight: 700,
                }}
              >
                ★ Từ mở rộng
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              className={`btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => toggleWordBookmark(word.id)}
              title="Lưu vào sổ từ khó"
            >
              <Bookmark size={14} />
              {isBookmarked ? 'Đã lưu từ khó' : 'Lưu từ khó'}
            </button>
            <button
              className={`btn btn-sm ${isMastered ? 'btn-jade' : 'btn-outline'}`}
              onClick={() => toggleWordMasteredQuick(word.id)}
            >
              <CheckCircle2 size={14} />
              {isMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Đóng">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div
          style={{
            padding: '24px',
            display: 'grid',
            gridTemplateColumns: chars.length > 0 ? '250px minmax(0, 1fr)' : '1fr',
            gap: '24px',
          }}
        >
          {/* Left Column: Mizige Stroke & Freehand Studio */}
          {chars.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              {chars.length > 1 && (
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {chars.map((ch, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedCharIdx(idx)}
                      className={`btn btn-sm ${selectedCharIdx === idx ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontFamily: 'var(--font-hanzi-serif)', fontSize: '17px', padding: '4px 12px' }}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              )}

              {/* Mode Switch */}
              <div
                style={{
                  display: 'flex',
                  background: 'var(--bg-subtle)',
                  padding: '3px',
                  borderRadius: '6px',
                  width: '100%',
                }}
              >
                <button
                  onClick={() => setMode('stroke')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '12px',
                    fontWeight: 600,
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    background: mode === 'stroke' ? 'var(--bg-elevated)' : 'transparent',
                    color: mode === 'stroke' ? 'var(--cinnabar)' : 'var(--text-secondary)',
                  }}
                >
                  Bút thuận động
                </button>
                <button
                  onClick={() => setMode('freehand')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '12px',
                    fontWeight: 600,
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    background: mode === 'freehand' ? 'var(--bg-elevated)' : 'transparent',
                    color: mode === 'freehand' ? 'var(--cinnabar)' : 'var(--text-secondary)',
                  }}
                >
                  Bảng tập đồ nét
                </button>
              </div>

              {/* Mizige Square */}
              <div className="mizige-box" style={{ width: '214px', height: '214px', position: 'relative' }}>
                {mode === 'stroke' ? (
                  <div ref={writerContainerRef} style={{ width: '210px', height: '210px' }} />
                ) : (
                  <>
                    <span
                      className="hanzi-serif"
                      style={{
                        position: 'absolute',
                        fontSize: '152px',
                        color: 'rgba(25, 23, 21, 0.12)',
                        pointerEvents: 'none',
                        userSelect: 'none',
                        lineHeight: 1,
                      }}
                    >
                      {activeChar}
                    </span>
                    <canvas
                      ref={canvasRef}
                      width={214}
                      height={214}
                      onPointerDown={startFreehand}
                      onPointerMove={moveFreehand}
                      onPointerUp={endFreehand}
                      onPointerCancel={endFreehand}
                      style={{
                        width: '214px',
                        height: '214px',
                        touchAction: 'none',
                        cursor: 'crosshair',
                        position: 'relative',
                        zIndex: 2,
                      }}
                    />
                  </>
                )}
              </div>

              {mode === 'stroke' ? (
                <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={handleAnimate}>
                    <Play size={13} /> Xem nét
                  </button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={handleStrokeQuiz}>
                    <Pencil size={13} /> Thử viết
                  </button>
                </div>
              ) : (
                <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={clearFreehand}>
                  <Eraser size={13} /> Xoá bảng viết lại
                </button>
              )}

              {strokeQuizStatus && mode === 'stroke' && (
                <p
                  style={{
                    margin: 0,
                    fontSize: '12px',
                    textAlign: 'center',
                    color: 'var(--cinnabar)',
                    fontWeight: 500,
                  }}
                >
                  {strokeQuizStatus}
                </p>
              )}
            </div>
          )}

          {/* Right Column: Lexical Deep Analysis */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', flexWrap: 'wrap' }}>
                <h2
                  className="hanzi-serif"
                  style={{ margin: 0, fontSize: '42px', lineHeight: 1.15, color: 'var(--text-ink)' }}
                >
                  {word.hanzi}
                </h2>
                <TonePinyin pinyin={word.pinyin} tones={word.tones} size={20} />
              </div>

              {word.hanViet && (
                <div
                  style={{
                    marginTop: '6px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: 'var(--cinnabar)',
                  }}
                >
                  ÂM HÁN VIỆT: {word.hanViet}
                </div>
              )}

              <p
                style={{
                  margin: '10px 0 0',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: 'var(--text-ink)',
                }}
              >
                {word.meaningVi}
              </p>

              <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => speakChinese(word.hanzi, { rate: 0.92 })}
                >
                  <Volume2 size={14} /> Nghe chuẩn (1.0x)
                </button>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => speakChinese(word.hanzi, { rate: 0.65 })}
                >
                  <Volume2 size={14} /> Nghe chậm (0.65x)
                </button>
              </div>

              <div style={{ marginTop: '12px' }}>
                <PronunciationCoach
                  targetHanzi={word.hanzi}
                  targetPinyin={word.pinyin}
                  lessonId={word.lessonId}
                  compact
                />
              </div>
            </div>

            {word.memoryTipVi && (
              <div
                style={{
                  padding: '12px 15px',
                  borderRadius: '8px',
                  background: 'var(--amber-soft)',
                  border: '1px solid var(--amber-border)',
                  fontSize: '13.5px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    color: 'var(--amber)',
                    marginBottom: '4px',
                  }}
                >
                  <Sparkles size={14} /> Chiết tự & Mẹo ghi nhớ sâu
                </div>
                <div style={{ color: 'var(--text-ink)' }}>{word.memoryTipVi}</div>
              </div>
            )}

            {word.collocations && word.collocations.length > 0 && (
              <div>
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
                  Cụm từ kết hợp thông dụng
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {word.collocations.map((col, idx) => (
                    <button
                      key={idx}
                      onClick={() => speakChinese(col.hanzi)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '7px 12px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-light)',
                        background: 'var(--bg-elevated)',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15px' }}>
                        {col.hanzi}
                      </span>
                      <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {col.pinyin}
                      </span>
                      <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                        · {col.meaningVi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div
              style={{
                padding: '14px 16px',
                borderRadius: '8px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-light)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                  }}
                >
                  Câu ví dụ ngữ cảnh
                </span>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => speakChinese(word.example.hanzi)}
                >
                  <Volume2 size={14} /> Đọc câu
                </button>
              </div>
              <div className="hanzi-sans" style={{ fontSize: '18px', fontWeight: 600 }}>
                {word.example.hanzi}
              </div>
              <div style={{ marginTop: '2px' }}>
                <TonePinyin pinyin={word.example.pinyin} size={13.5} />
              </div>
              <div style={{ marginTop: '4px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                {word.example.meaningVi}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
