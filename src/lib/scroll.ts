/* ============================================================
   SCROLL — Lenis (smooth scroll) sincronizado con GSAP/ScrollTrigger.
   Este cableado es el que evita reconfigurar el loop más adelante:
   Lenis maneja el scroll, y en cada frame le avisa a ScrollTrigger.
   ============================================================ */

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

export function initScroll(): Lenis | null {
  // Respeta reduce-motion: sin smooth scroll, sin RAF loop.
  if (prefersReducedMotion) {
    ScrollTrigger.refresh();
    return null;
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  // Lenis -> ScrollTrigger: cada scroll actualiza los triggers.
  lenis.on('scroll', ScrollTrigger.update);

  // Un solo RAF: GSAP maneja el ticker, Lenis se engancha a él.
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // GSAP da segundos, Lenis espera ms
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}
