import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New route → top of page. A section target (router state { scrollTo: 'waitlist' }
// or a #hash) → scroll to that section once it has rendered.
export const WAITLIST_LINK = { pathname: '/', state: { scrollTo: 'waitlist' } };

export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  const target = (state && state.scrollTo) || (hash ? hash.slice(1) : '');
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!target) return;
    let tries = 0, timer;
    const go = () => {
      const el = document.getElementById(target);
      // Arriving from another page: land on the section directly. A smooth scroll
      // here reads as the page "wandering", and it never runs in throttled tabs.
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      else if (tries++ < 30) timer = setTimeout(go, 100);
    };
    // let the new route mount before looking for the section
    timer = setTimeout(go, 250);
    return () => clearTimeout(timer);
  }, [pathname, target]);
  return null;
}
