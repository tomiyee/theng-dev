import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    goatcounter?: { count: (vars: { path: string }) => void };
  }
}

/**
 * Report client-side route changes to GoatCounter. The initial page load is
 * counted by count.js itself, so the first render is skipped.
 */
const usePageviews = (): void => {
  const { pathname } = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    window.goatcounter?.count({ path: pathname });
  }, [pathname]);
};

export default usePageviews;
