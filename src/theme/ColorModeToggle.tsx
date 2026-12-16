import { IconButton, IconButtonProps } from '@mui/material';
import { DarkMode, LightMode } from '@mui/icons-material';
import { FC } from 'react';
import { useColorMode } from './ColorMode';

/** Switches between light and dark mode. */
const ColorModeToggle: FC<IconButtonProps> = (props) => {
  const { mode, toggle } = useColorMode();
  const label = `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`;
  return (
    <IconButton
      aria-label={label}
      title={label}
      onClick={toggle}
      color="inherit"
      {...props}
    >
      {mode === 'dark' ? <LightMode /> : <DarkMode />}
    </IconButton>
  );
};

export default ColorModeToggle;
