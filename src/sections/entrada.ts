import { gsap } from 'gsap';

export function initEntrada(): void {
  const eye = document.querySelector<HTMLElement>('#eye');
  const iris = document.querySelector<HTMLElement>('.eye__iris');
  const pupil = document.querySelector<HTMLElement>('.eye__pupil');
  const quote = document.querySelector<HTMLElement>('.entrada__quote');
  const hint = document.querySelector<HTMLElement>('.scroll-hint');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !eye) return;

  const eyeState = { open: 0 };
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(eyeState, {
    open: 1, duration: 1.6, ease: 'power3.inOut',
    onUpdate: () => eye.style.setProperty('--eye-open', String(eyeState.open)),
  }, 0);

  if (iris) tl.from(iris, { scale: 0.92, opacity: 0.6, duration: 1.6, ease: 'power2.out' }, 0);
  if (quote) tl.fromTo(quote, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.1 }, '-=0.5');
  if (hint) tl.fromTo(hint, { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.3');

  gsap.to('.scroll-hint__line', {
    scaleY: 0.6, transformOrigin: 'top', duration: 1.2,
    repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.6,
  });

  if (pupil) {
    const xTo = gsap.quickTo(pupil, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(pupil, 'y', { duration: 0.5, ease: 'power3' });
    const MAX = 14;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    window.addEventListener('mousemove', (e) => {
      const r = eye.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      xTo(clamp(dx) * MAX);
      yTo(clamp(dy) * MAX);
    });
  }

  let hidden = false;
  window.addEventListener('scroll', () => {
    if (!hidden && window.scrollY > 12 && hint) {
      hidden = true;
      gsap.to(hint, { opacity: 0, duration: 0.4 });
    }
  }, { passive: true });
}
