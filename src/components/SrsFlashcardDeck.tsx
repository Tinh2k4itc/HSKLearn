import React, { useEffect, useRef, useState } from 'react';
import { Bookmark, RotateCw, Volume2 } from 'lucide-react';
import { VocabItem } from '../types/curriculum';
import { POS_LABELS } from '../data/foundationData';
import { SrsRating, useLearning } from '../context/LearningContext';
import { TonePinyin } from './TonePinyin';
import { speakChinese } from '../utils/speech';
import { triggerHaptic } from '../utils/nativeBridge';
import { gsap, prefersReducedMotion, useGSAP } from '../utils/gsapSetup';

interface SrsFlashcardDeckProps {
  deck: VocabItem[];
  onReviewedCountChange?: (reviewedCount: number) => void;
  onEmptyFallback?: () => void;
}

export const SrsFlashcardDeck: React.FC<SrsFlashcardDeckProps> = ({
  deck,
  onReviewedCountChange,
  onEmptyFallback,
}) => {
  const { state, reviewWord, toggleWordBookmark } = useLearning();
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const flipperRef = useRef<HTMLDivElement | null>(null);
  const backStack1Ref = useRef<HTMLDivElement | null>(null);
  const backStack2Ref = useRef<HTMLDivElement | null>(null);
  const ratingBarRef = useRef<HTMLDivElement | null>(null);

  const quickTiltX = useRef<gsap.QuickToFunc | null>(null);
  const quickTiltY = useRef<gsap.QuickToFunc | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Reset card index when deck source changes meaningfully
  const deckSignature = deck.map((d) => d.id).slice(0, 8).join('|') + `:${deck.length}`;
  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
    if (flipperRef.current) {
      gsap.set(flipperRef.current, { rotationY: 0, x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1 });
    }
  }, [deckSignature]);

  const activeCard = deck.length > 0 ? deck[cardIndex % deck.length] : null;

  // Setup GSAP quickTo for silky 60fps pointer 3D parallax tilt + initial card deal entrance
  const { contextSafe } = useGSAP(
    () => {
      if (!tiltWrapRef.current || prefersReducedMotion()) return;

      quickTiltX.current = gsap.quickTo(tiltWrapRef.current, 'rotationX', {
        duration: 0.35,
        ease: 'power3.out',
      });
      quickTiltY.current = gsap.quickTo(tiltWrapRef.current, 'rotationY', {
        duration: 0.35,
        ease: 'power3.out',
      });

      if (flipperRef.current) {
        gsap.fromTo(
          flipperRef.current,
          { y: 24, scale: 0.95, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.42, ease: 'power3.out' }
        );
      }
    },
    { scope: stageRef, dependencies: [deckSignature] }
  );

  // Animate Rating Bar entrance whenever card flips to back
  useGSAP(
    () => {
      if (!flipped || !ratingBarRef.current || prefersReducedMotion()) return;
      const buttons = ratingBarRef.current.querySelectorAll('button');
      gsap.fromTo(
        buttons,
        { y: 14, autoAlpha: 0, scale: 0.96 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.28,
          stagger: 0.04,
          ease: 'back.out(1.6)',
          clearProps: 'transform',
        }
      );
    },
    { scope: stageRef, dependencies: [flipped, activeCard?.id] }
  );

  // Context-safe 3D card flip timeline
  const handleToggleFlip = contextSafe(() => {
    if (isAnimating || !flipperRef.current) return;
    triggerHaptic('light');
    const nextFlipped = !flipped;
    setFlipped(nextFlipped);

    if (prefersReducedMotion()) {
      gsap.set(flipperRef.current, { rotationY: nextFlipped ? 180 : 0 });
      return;
    }

    setIsAnimating(true);
    const targetRotY = nextFlipped ? 180 : 0;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        if (nextFlipped && activeCard) {
          speakChinese(activeCard.hanzi, { rate: 0.92 });
        }
      },
    });

    // Lift card up slightly at 90deg midpoint, then settle smoothly with subtle overshoot
    tl.to(
      flipperRef.current,
      {
        y: -10,
        scale: 1.03,
        duration: 0.18,
        ease: 'power2.out',
      },
      0
    )
      .to(
        flipperRef.current,
        {
          rotationY: targetRotY,
          duration: 0.46,
          ease: 'back.out(1.22)',
        },
        0
      )
      .to(
        flipperRef.current,
        {
          y: 0,
          scale: 1,
          duration: 0.24,
          ease: 'power2.inOut',
        },
        0.2
      );
  });

  // Context-safe directional swipe-out + next card deal-in
  const handleRateCard = contextSafe((rating: SrsRating) => {
    if (!activeCard || isAnimating || !flipperRef.current) return;
    triggerHaptic(rating >= 2 ? 'success' : 'warning');
    const ratedWordId = activeCard.id;

    // Direction based on rating: 0 (left/forget), 1 (down-left/hard), 2 (right/good), 3 (up-right/easy)
    const exitVars =
      rating === 0
        ? { x: -135, y: 12, rotation: -8 }
        : rating === 1
        ? { x: -75, y: 26, rotation: -4 }
        : rating === 2
        ? { x: 135, y: -8, rotation: 7 }
        : { x: 155, y: -24, rotation: 9 };

    if (prefersReducedMotion()) {
      reviewWord(ratedWordId, rating);
      const nextCount = sessionReviewed + 1;
      setSessionReviewed(nextCount);
      onReviewedCountChange?.(nextCount);
      setFlipped(false);
      setCardIndex((i) => i + 1);
      gsap.set(flipperRef.current, { rotationY: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      return;
    }

    setIsAnimating(true);

    // Reset tilt wrapper smoothly
    quickTiltX.current?.(0);
    quickTiltY.current?.(0);

    const tl = gsap.timeline({
      onComplete: () => {
        // Advance state while card is invisible
        setFlipped(false);
        setCardIndex((i) => i + 1);
        const nextCount = sessionReviewed + 1;
        setSessionReviewed(nextCount);
        onReviewedCountChange?.(nextCount);

        window.setTimeout(() => {
          reviewWord(ratedWordId, rating);
        }, 30);

        if (!flipperRef.current) {
          setIsAnimating(false);
          return;
        }

        // Deal next card from stack depth (front side facing user)
        gsap.set(flipperRef.current, {
          rotationY: 0,
          rotation: 0,
          x: 0,
          y: 22,
          scale: 0.93,
          autoAlpha: 0,
        });

        gsap.to(flipperRef.current, {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.34,
          ease: 'power3.out',
          onComplete: () => setIsAnimating(false),
        });
      },
    });

    // Animate underlying stack cards moving forward slightly
    if (backStack1Ref.current) {
      tl.fromTo(
        backStack1Ref.current,
        { y: 10, scale: 0.965 },
        { y: 4, scale: 0.985, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' },
        0
      );
    }

    tl.to(
      flipperRef.current,
      {
        ...exitVars,
        autoAlpha: 0,
        scale: 0.95,
        duration: 0.24,
        ease: 'power2.in',
      },
      0
    );
  });

  // Pointer 3D parallax handler
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimating || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 .. +0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 .. +0.5
    quickTiltY.current?.(relX * 9);
    quickTiltX.current?.(-relY * 7);
  };

  const handlePointerLeave = () => {
    quickTiltX.current?.(0);
    quickTiltY.current?.(0);
  };

  // Native Mobile Touch Swipe Left (Quên) / Swipe Right (Nhớ tốt) when card is flipped
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!flipped || isAnimating) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!flipped || isAnimating || !touchStartRef.current || !flipperRef.current) return;
    const t = e.touches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) {
      gsap.set(flipperRef.current, {
        x: dx * 0.65,
        rotation: dx * 0.04,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!flipped || isAnimating || !touchStartRef.current || !flipperRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    touchStartRef.current = null;

    if (dx > 78) {
      handleRateCard(2); // Swipe Right -> Nhớ tốt
    } else if (dx < -78) {
      handleRateCard(0); // Swipe Left -> Quên
    } else {
      gsap.to(flipperRef.current, { x: 0, rotation: 0, duration: 0.22, ease: 'power2.out' });
    }
  };

  // Keyboard shortcuts: Space to flip, R to speak, 1-4 to rate
  useEffect(() => {
    if (!activeCard) return;
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleToggleFlip();
      } else if (e.key.toLowerCase() === 'r') {
        speakChinese(activeCard.hanzi);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        const map: Record<string, SrsRating> = { '1': 0, '2': 1, '3': 2, '4': 3 };
        handleRateCard(map[e.key]);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeCard, flipped, isAnimating]);

  if (!activeCard) {
    return (
      <div className="editorial-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ fontSize: '16px', fontWeight: 600 }}>
          Bộ thẻ này hiện chưa có từ nào (ví dụ: bạn chưa lưu từ khó nào vào sổ ⭐).
        </p>
        {onEmptyFallback && (
          <button className="btn btn-primary" onClick={onEmptyFallback}>
            Chuyển sang ôn Toàn bộ từ vựng
          </button>
        )}
      </div>
    );
  }

  const isBookmarked = state.words[activeCard.id]?.bookmarked ?? false;
  const posLabel = POS_LABELS[activeCard.pos]?.vi ?? activeCard.pos;

  return (
    <div ref={stageRef} style={{ maxWidth: '620px', margin: '0 auto' }}>
      {/* 3D Perspective Stage with Layered Deck Stack */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          perspective: '1300px',
          paddingBottom: '18px',
        }}
      >
        {/* Background Deck Stack Cards for Depth */}
        {deck.length > 2 && (
          <div
            ref={backStack2Ref}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0 22px 18px 22px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-strong)',
              transform: 'translateY(16px) scale(0.94)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />
        )}
        {deck.length > 1 && (
          <div
            ref={backStack1Ref}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0 11px 18px 11px',
              borderRadius: 'var(--radius-lg)',
              background: '#fdfbf7',
              border: '1px solid var(--border-strong)',
              transform: 'translateY(9px) scale(0.97)',
              boxShadow: '0 6px 18px rgba(25,23,21,0.05)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Tilt Wrapper */}
        <div
          ref={tiltWrapRef}
          style={{
            position: 'relative',
            zIndex: 3,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {/* 3D Flipper Container */}
          <div
            ref={flipperRef}
            onClick={handleToggleFlip}
            style={{
              position: 'relative',
              minHeight: '368px',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              cursor: 'pointer',
            }}
          >
            {/* FRONT FACE (0deg) */}
            <div
              className="flashcard-face flashcard-face-front"
              style={{
                position: 'absolute',
                inset: 0,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'var(--bg-elevated)',
                border: '1.5px solid var(--border-strong)',
                borderRadius: 'var(--radius-lg)',
                padding: '26px 30px',
                boxShadow: 'var(--shadow-elevated)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Top Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className="seal-stamp">
                    Bài {String(activeCard.lessonId).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {activeCard.pos} · {posLabel}
                  </span>
                </div>

                <div
                  style={{ display: 'flex', gap: '6px' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => speakChinese(activeCard.hanzi)}
                    title="Phím tắt: R"
                  >
                    <Volume2 size={14} /> Nghe (R)
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => toggleWordBookmark(activeCard.id)}
                    title="Lưu sổ từ khó"
                  >
                    <Bookmark size={14} />
                  </button>
                </div>
              </div>

              {/* Center Hanzi on Mizige */}
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div
                  className="mizige-box hanzi-serif"
                  style={{
                    minWidth: activeCard.hanzi.length > 2 ? '170px' : '124px',
                    height: '124px',
                    padding: '0 24px',
                    fontSize: activeCard.hanzi.length > 3 ? '38px' : '56px',
                    marginBottom: '16px',
                    boxShadow: '0 6px 18px rgba(196, 55, 43, 0.08)',
                  }}
                >
                  {activeCard.hanzi}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                  }}
                >
                  <RotateCw size={13} /> Nhấn vào thẻ hoặc phím <code>Space</code> để lật 3D xem đáp án
                </div>
              </div>

              {/* Bottom Index */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
              >
                <span>Mặt trước · Chữ Hán</span>
                <span className="font-mono">
                  Thẻ {(cardIndex % deck.length) + 1} / {deck.length}
                </span>
              </div>
            </div>

            {/* BACK FACE (180deg) */}
            <div
              className="flashcard-face flashcard-face-back"
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'linear-gradient(180deg, #ffffff 0%, #faf6ee 100%)',
                border: '1.5px solid var(--cinnabar-border)',
                borderRadius: 'var(--radius-lg)',
                padding: '22px 28px',
                boxShadow: 'var(--shadow-elevated)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflowY: 'auto',
              }}
            >
              {/* Top Meta */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="seal-stamp seal-stamp-filled">ĐÁP ÁN CHI TIẾT</span>
                <div
                  style={{ display: 'flex', gap: '6px' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => speakChinese(activeCard.hanzi, { rate: 0.65 })}
                  >
                    <Volume2 size={14} /> Nghe chậm
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => toggleWordBookmark(activeCard.id)}
                  >
                    <Bookmark size={14} />
                  </button>
                </div>
              </div>

              {/* Center Lexical Breakdown */}
              <div style={{ textAlign: 'center', margin: '8px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
                  <span className="hanzi-serif" style={{ fontSize: '38px', lineHeight: 1.15 }}>
                    {activeCard.hanzi}
                  </span>
                  <TonePinyin pinyin={activeCard.pinyin} tones={activeCard.tones} size={20} />
                </div>

                {activeCard.hanViet && (
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      color: 'var(--cinnabar)',
                      marginTop: '3px',
                    }}
                  >
                    HÁN VIỆT: {activeCard.hanViet}
                  </div>
                )}

                <div style={{ fontSize: '20px', fontWeight: 700, marginTop: '6px', color: 'var(--text-ink)' }}>
                  {activeCard.meaningVi}
                </div>
              </div>

              {/* Tip & Context Example */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {activeCard.memoryTipVi && (
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'var(--amber-soft)',
                      border: '1px solid var(--amber-border)',
                      fontSize: '12.5px',
                      lineHeight: 1.45,
                    }}
                  >
                    <strong style={{ color: 'var(--amber)' }}>Mẹo nhớ:</strong>{' '}
                    {activeCard.memoryTipVi}
                  </div>
                )}

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(activeCard.example.hanzi);
                  }}
                  style={{
                    padding: '9px 13px',
                    borderRadius: '8px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-light)',
                    fontSize: '13px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div>
                    <div className="hanzi-sans" style={{ fontWeight: 600, fontSize: '15.5px' }}>
                      {activeCard.example.hanzi}
                    </div>
                    <TonePinyin pinyin={activeCard.example.pinyin} size={12} />
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12.5px' }}>
                      {activeCard.example.meaningVi}
                    </div>
                  </div>
                  <Volume2 size={15} color="var(--cinnabar)" style={{ flexShrink: 0 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SM-2 Rating Controls with Directional Swipe Triggers */}
      {flipped && (
        <div
          ref={ratingBarRef}
          style={{
            marginTop: '6px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '10px',
          }}
        >
          <button
            type="button"
            disabled={isAnimating}
            className="btn btn-outline"
            style={{
              borderColor: 'var(--cinnabar)',
              color: 'var(--cinnabar)',
              flexDirection: 'column',
              padding: '10px',
            }}
            onClick={() => handleRateCard(0)}
          >
            <span>← 1 · Quên</span>
            <span style={{ fontSize: '11px', opacity: 0.8 }}>Ôn lại 10p</span>
          </button>
          <button
            type="button"
            disabled={isAnimating}
            className="btn btn-outline"
            style={{
              borderColor: 'var(--amber)',
              color: 'var(--amber)',
              flexDirection: 'column',
              padding: '10px',
            }}
            onClick={() => handleRateCard(1)}
          >
            <span>↙ 2 · Hơi khó</span>
            <span style={{ fontSize: '11px', opacity: 0.8 }}>Sau 1 ngày</span>
          </button>
          <button
            type="button"
            disabled={isAnimating}
            className="btn btn-jade"
            style={{ flexDirection: 'column', padding: '10px' }}
            onClick={() => handleRateCard(2)}
          >
            <span>3 · Nhớ tốt →</span>
            <span style={{ fontSize: '11px', opacity: 0.85 }}>Chuẩn SM-2</span>
          </button>
          <button
            type="button"
            disabled={isAnimating}
            className="btn btn-primary"
            style={{ flexDirection: 'column', padding: '10px' }}
            onClick={() => handleRateCard(3)}
          >
            <span>4 · Rất dễ ↗</span>
            <span style={{ fontSize: '11px', opacity: 0.85 }}>Giãn cách xa</span>
          </button>
        </div>
      )}
    </div>
  );
};
