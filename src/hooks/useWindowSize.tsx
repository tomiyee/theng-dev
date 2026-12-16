import { useState, useEffect } from 'react';

/**
 * Returns the width and height of the window, reacting as the user resizes
 */
const useWindowSize = (): [number, number] => {
  const [windowSize, setWindowSize] = useState<[number, number]>(() =>
    typeof window === 'undefined'
      ? [1280, 800]
      : [window.innerWidth, window.innerHeight],
  );
  useEffect(() => {
    const handleWindowResize = () =>
      setWindowSize([window.innerWidth, window.innerHeight]);
    window.addEventListener('resize', handleWindowResize);
    return () => window.removeEventListener('resize', handleWindowResize);
  }, []);
  return windowSize;
};
export default useWindowSize;
