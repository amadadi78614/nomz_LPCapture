import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Fades sections in as they scroll into view.
// Elements opt in with className="reveal". Content is visible by default;
// it only starts hidden once this hook has marked the page, so nothing stays
// invisible if the observer is unavailable. Reduced-motion users see no motion
// (handled in motion.css).
export default function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const items = [...document.querySelectorAll('.reveal:not(.is-in)')];
    if (!items.length) return undefined;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    document.documentElement.classList.add('reveal-on');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
