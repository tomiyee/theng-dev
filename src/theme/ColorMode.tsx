import { PaletteMode } from '@mui/material';
import {
  FC,
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

const STORAGE_KEY = 'color-mode';
const QUERY = '(prefers-color-scheme: dark)';

interface ColorModeValue {
  mode: PaletteMode;
  toggle: () => void;
}

const ColorModeContext = createContext<ColorModeValue>({
  mode: 'dark',
  toggle: () => undefined,
});

const readSaved = (): PaletteMode | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
};

/** Prerendering has no window, so it falls back to dark (the original look). */
const initialMode = (): PaletteMode => {
  if (typeof window === 'undefined') return 'dark';
  return readSaved() ?? (window.matchMedia(QUERY).matches ? 'dark' : 'light');
};

/**
 * Holds the colour mode. Follows the system preference until the user picks a
 * mode with the toggle, which is then saved to localStorage.
 */
export const ColorModeProvider: FC<PropsWithChildren> = ({ children }) => {
  const [mode, setMode] = useState<PaletteMode>(initialMode);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const onChange = () => {
      if (readSaved() === null) setMode(media.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const toggle = () =>
    setMode((old) => {
      const next = old === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be unavailable (private mode); the toggle still works.
      }
      return next;
    });

  return (
    <ColorModeContext.Provider value={{ mode, toggle }}>
      {children}
    </ColorModeContext.Provider>
  );
};

export const useColorMode = () => useContext(ColorModeContext);
