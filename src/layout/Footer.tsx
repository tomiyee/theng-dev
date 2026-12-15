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
          <Typography component="span" color="secondary.light">
            ©2026
          </Typography>
        </Typography>
      </Stack>
    </StyledFooter>
  );
};

export default Footer;

const StyledFooter = styled(BottomNavigation)(({ theme }) => ({
  background: theme.palette.primary.main,
  color: theme.palette.grey[50],
  height: '120px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  transition: 'background-color 0.2s 0s',
  borderRadius: '0.5rem',
  background: theme.palette.secondary.light,
  '&:hover': {
    background: theme.palette.error.main,
  },
})) as typeof IconButton;
