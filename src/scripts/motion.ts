// Page motion with GSAP + ScrollTrigger (see the gsap-core and gsap-scrolltrigger skills).
// Rules: no page loader, transforms and opacity only, nothing runs for prefers-reduced-motion,
// and Base.astro shows all content again if this script never runs.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window { __ocMotion?: boolean }
}
window.__ocMotion = true;

const root = document.documentElement;
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero: the headline shows at once (no delay to the main paint); facts and mockup follow.
  const hero = gsap.timeline({ defaults: { ease: 'power2.out' } });
  hero
    .fromTo('[data-hero]', { y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 })
    .from('.frame .tok', { opacity: 0, y: 8, duration: 0.35, stagger: 0.04 }, '-=0.25');

  // Sections and cards fade up as they reach the viewport. end: 'max' keeps every trigger
  // active once passed, so content above a deep link (e.g. #faq) still appears.
  gsap.set('[data-reveal]', { y: 24 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    end: 'max',
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', overwrite: true }),
  });

  // Dashboard bars grow from the baseline.
  gsap.from('.bars div', {
    scaleY: 0,
    transformOrigin: 'bottom',
    duration: 0.6,
    stagger: 0.05,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.bars', start: 'top 85%', once: true },
  });

  // Walkthrough and role panels fade in when a tab changes (event from tabs.ts).
  const onTab = (e: Event): void => {
    const panel = (e as CustomEvent<HTMLElement>).detail;
    gsap.fromTo(panel, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', overwrite: true });
  };
  document.addEventListener('oc:tabchange', onTab);

  // Fonts change line heights, so recalculate trigger positions once they load.
  document.fonts.ready.then(() => ScrollTrigger.refresh());

  return () => {
    // The visitor turned on reduced motion mid-visit: show everything without animation.
    document.removeEventListener('oc:tabchange', onTab);
    root.classList.remove('motion');
  };
});
