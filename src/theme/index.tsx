import { PaletteMode, ThemeOptions } from '@mui/material';

declare module '@mui/material/styles' {
  interface Palette {
    banner: { top: string; bottom: string; boid: string };
  }
  interface PaletteOptions {
    banner?: { top: string; bottom: string; boid: string };
  }
}

/**
 * Builds the theme options for a colour mode. Sections should read colours
 * from palette tokens (`background.*`, `text.primary`, `secondary.main`) so
 * they work in both modes. Every text/background pair here meets WCAG AA.
 */
const getThemeOptions = (mode: PaletteMode): ThemeOptions => ({
  palette:
    mode === 'dark'
      ? {
          mode,
          primary: { main: '#32354d' },
          secondary: { main: '#5cb8f7', contrastText: '#0d1b2a' },
          error: { main: '#b15e6c' },
          background: { default: '#32354d', paper: '#232535' },
          text: { primary: '#ffffff', secondary: 'rgba(255,255,255,0.75)' },
          banner: {
            top: 'hsl(204, 98%, 20%)',
            bottom: 'hsl(233, 21%, 25%)',
            boid: '247,247,249',
          },
        }
      : {
          mode,
          primary: { main: '#32354d' },
          secondary: { main: '#0265a8', contrastText: '#ffffff' },
          error: { main: '#b15e6c' },
          background: { default: '#f4f5fa', paper: '#ffffff' },
          text: { primary: '#1c1e2e', secondary: 'rgba(28,30,46,0.75)' },
          banner: {
            top: 'hsl(204, 80%, 86%)',
            bottom: 'hsl(230, 30%, 96%)',
            boid: '28,30,46',
          },
        },
  typography: {
    fontFamily: '"Raleway",sans-serif',
    fontWeightRegular: 500,
    fontWeightMedium: 600,
    fontWeightLight: 400,
    fontSize: 16,
    h1: { fontSize: '3.5rem', fontWeight: 600 },
    h2: { fontSize: '2.6rem', fontWeight: 600 },
    h3: { fontSize: '2.2rem', fontWeight: 600 },
    h5: { fontWeight: 600 },
    h4: { fontWeight: 600, fontSize: '1.9rem' },
  },
});

export default getThemeOptions;
