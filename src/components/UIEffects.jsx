import { useEffect } from 'react';

const revealSelector = [
  '.section-head-editorial',
  '.academic-trajectory-block',
  '.contact-content-grid',
  '.footer-cta',
  '.footer-grid',
].join(',');

export default function UIEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = [...document.querySelectorAll(revealSelector)];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    root.dataset.motionReady = 'true';
    elements.forEach((element) => element.classList.add('scroll-reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      delete root.dataset.motionReady;
    };
  }, []);

  return null;
}
