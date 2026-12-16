import {
  BottomNavigation,
  IconButton,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { FC } from 'react';
import { Email, GitHub, LinkedIn } from '@mui/icons-material';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../utils/contact';

const Footer: FC = () => {
  return (
    <StyledFooter>
      <Stack spacing={1} alignItems="center">
        <Stack direction="row" spacing={2}>
          <StyledIconButton aria-label="Email" href={`mailto:${EMAIL}`}>
            <Email />
          </StyledIconButton>
          <StyledIconButton
            aria-label="LinkedIn"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn />
          </StyledIconButton>
          <StyledIconButton
            aria-label="GitHub"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub />
          </StyledIconButton>
        </Stack>

        <Typography>
          TOMMY HENG{' '}
          <Typography component="span" color="secondary.main">
            ©2026
          </Typography>
        </Typography>
      </Stack>
    </StyledFooter>
  );
};

export default Footer;

const StyledFooter = styled(BottomNavigation)(({ theme }) => ({
  background: theme.palette.background.default,
  color: theme.palette.text.primary,
  height: '120px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  transition: 'background-color 0.2s 0s',
  borderRadius: '0.5rem',
  background: theme.palette.secondary.main,
  color: theme.palette.secondary.contrastText,
  '&:hover': {
    background: theme.palette.text.primary,
    color: theme.palette.background.default,
  },
})) as typeof IconButton;
