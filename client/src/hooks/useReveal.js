import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Fades `.reveal` elements in as they scroll into view. Content stays visible
// if IntersectionObserver is missing or the user prefers reduced motion.
export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduce) return undefined;

    const root = document.documentElement;
    root.classList.add('js-reveal');

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // wait a tick so the new route has rendered
    const t = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    }, 60);

    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
}
