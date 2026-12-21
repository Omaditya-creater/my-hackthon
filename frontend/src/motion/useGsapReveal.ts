import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  /** Use ScrollTrigger for below-the-fold sections (default: false) */
  onScroll?: boolean;
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
}

/**
 * StrictMode-safe GSAP staggered reveal hook that automatically respects
 * `prefers-reduced-motion: reduce` and clears inline transforms after completion.
 */
export function useGsapReveal(
  containerRef: RefObject<HTMLElement | null>,
  selector: string,
  options: RevealOptions = {}
): void {
  const { onScroll = false, y = 14, duration = 0.48, stagger = 0.055, delay = 0 } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, container);
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          ...(onScroll
            ? {
                scrollTrigger: {
                  trigger: container,
                  start: 'top 90%',
                  once: true,
                },
              }
            : {}),
        }
      );
    }, container);

    return () => ctx.revert();
  }, [containerRef, selector, onScroll, y, duration, stagger, delay]);
}
