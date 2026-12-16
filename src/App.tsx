import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { FC, PropsWithChildren, useMemo } from 'react';
import Routes from './routes';

import getThemeOptions from './theme';
import { ColorModeProvider, useColorMode } from './theme/ColorMode';

const ThemedApp: FC<PropsWithChildren> = ({ children }) => {
  const { mode } = useColorMode();
  const theme = useMemo(() => createTheme(getThemeOptions(mode)), [mode]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

const App: React.FC = () => (
  <ColorModeProvider>
    <ThemedApp>
      <Routes />
    </ThemedApp>
  </ColorModeProvider>
);
export default App;
