import { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Choreographs page hero, 3D book covers, and card grids using official GSAP + useGSAP patterns.
 * Caps staggered card count to 18 items per batch for guaranteed 60fps even on 330-word pages.
 */
export function useGsapPageReveal(
  containerRef: RefObject<HTMLElement | null>,
  dependencies: unknown[] = []
): void {
  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root || prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      const heroes = root.querySelectorAll<HTMLElement>('[data-gsap="hero"]');
      if (heroes.length > 0) {
        tl.fromTo(
          heroes,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.46,
            stagger: 0.06,
            clearProps: 'transform,opacity,visibility',
          },
          0
        );
      }

      const books = root.querySelectorAll<HTMLElement>('[data-gsap="book-cover"]');
      if (books.length > 0) {
        tl.fromTo(
          books,
          { rotationY: -20, x: -10, scale: 0.96, autoAlpha: 0, transformPerspective: 900 },
          {
            rotationY: 0,
            x: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.56,
            stagger: 0.07,
            ease: 'back.out(1.35)',
            clearProps: 'transform,opacity,visibility',
          },
          0.06
        );
      }

      const allCards = Array.from(root.querySelectorAll<HTMLElement>('.editorial-card'));
      // Exclude hero cards already animated and cap batch to 18 visible cards for 60fps
      const targetCards = allCards
        .filter((el) => el.dataset.gsap !== 'hero' && el.dataset.gsap !== 'skip')
        .slice(0, 18);

      if (targetCards.length > 0) {
        tl.fromTo(
          targetCards,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.38,
            stagger: 0.035,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
          },
          0.08
        );
      }
    },
    { scope: containerRef, dependencies }
  );
}
