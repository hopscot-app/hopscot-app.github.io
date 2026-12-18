import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const context = gsap.context(() => {
    const hero = document.querySelector('.hero');
    if (hero) {
      const intro = hero.querySelectorAll(':scope > h1, :scope > p, :scope > .hero-actions, :scope > .hero-showcase');
      gsap.from(intro, { y: 14, opacity: .25, duration: .65, stagger: .075, ease: 'power3.out', clearProps: 'opacity,transform' });
    } else {
      gsap.from('.page-heading, .doc-heading', { y: 10, opacity: .5, duration: .4, ease: 'power2.out', clearProps: 'opacity,transform' });
    }
    for (const target of document.querySelectorAll<HTMLElement>('[data-reveal], .feature-row, .page > section, .page > .prose, .page > .platforms, .page > .table-scroll, .release-entry, .doc-article .prose > h2')) {
      if (target.closest('.hero')) continue;
      ScrollTrigger.create({ trigger: target, start: 'top 92%', once: true, onEnter: () => {
        gsap.from(target, { y: 14, opacity: .65, duration: .55, ease: 'power3.out', clearProps: 'opacity,transform' });
      } });
    }
  });
  for (const chart of document.querySelectorAll('.benchmark-chart')) {
    gsap.from(chart.querySelectorAll('.chart-fill'), { scaleX: 0, duration: .75, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: chart, start: 'top 90%', once: true } });
  }
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return () => context.revert();
});
window.addEventListener('pagehide', () => { motion.revert(); });
