import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/admin';

function parseRoute(pathname: string): AppRoute {
  return pathname === '/admin' || pathname.startsWith('/admin/') ? '/admin' : '/';
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    if (parseRoute(window.location.pathname) === next) {
      return;
    }

    const applyNavigation = () => {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    const doc = document as DocumentWithTransition;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof doc.startViewTransition === 'function' && !prefersReduced) {
      doc.startViewTransition(applyNavigation);
    } else {
      applyNavigation();
    }
  }, []);

  return { route, navigate };
}
