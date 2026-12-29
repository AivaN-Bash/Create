import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/blocks' | '/farms' | '/builds' | '/admin';

function parseRoute(pathname: string): AppRoute {
  if (pathname === '/blocks' || pathname.startsWith('/blocks/')) return '/blocks';
  if (pathname === '/farms' || pathname.startsWith('/farms/')) return '/farms';
  if (pathname === '/builds' || pathname.startsWith('/builds/')) return '/builds';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return '/admin';
  return '/';
}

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
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', next);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return { route, navigate };
}
