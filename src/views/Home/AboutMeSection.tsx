import {
  Box,
  Button,
  Chip,
  Grid,
  Typography,
  alpha,
  styled,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CodeIcon from '@mui/icons-material/Code';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { EMAIL, LINKEDIN_URL } from '../../utils/contact';
import profile from '../../assets/profile.webp';
import { FC, ReactNode } from 'react';
import HomePageSection from './HomePageSection';

const highlights: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <CodeIcon />,
    title: 'Frontend Engineering',
    desc: 'Production React, React Native, and TypeScript. Research Home merged nine apps and lifted usage 17%.',
  },
  {
    icon: <DesignServicesIcon />,
    title: 'UX & User Research',
    desc: 'User testing and weekly design reviews for robot interfaces and investor tools.',
  },
  {
    icon: <AutoAwesomeIcon />,
    title: 'AI Tooling',
    desc: 'A research workspace AI agents can read, and AI summaries with source links.',
  },
];

const skillGroups: { label: string; skills: string[] }[] = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'SQL', 'Java'],
  },
  {
    label: 'Frontend & Mobile',
    skills: ['React', 'React Native', 'Expo', 'Next.js', 'Material UI', 'Vite'],
  },
  {
    label: 'Backend & Testing',
    skills: ['Node.js', 'Axum', 'PostgreSQL', 'AWS', 'Cypress'],
  },
];

const AboutMeSection: FC = () => {
  return (
    <HomePageSection
      title="About Me"
      id="about"
      componentProps={{
        sx: (theme) => ({
          background: `radial-gradient(circle at 15% 20%, ${alpha(
            theme.palette.secondary.main,
            0.18,
          )} 0%, transparent 45%), ${theme.palette.background.default}`,
        }),
      }}
    >
      <Grid
        container
        spacing={{ xs: 5, md: 8 }}
        alignItems="center"
        justifyContent="center"
      >
        <Grid item xs={12} md={5} display="flex" justifyContent="center">
          <Portrait />
        </Grid>
        <Grid item xs={12} md={7}>
          <Typography
            variant="h3"
            color="text.primary"
            fontSize={{ xs: '1.8rem', md: '2.2rem' }}
            pb={2}
          >
            Interfaces for complex systems, built for the{' '}
            <Box component="span" color="secondary.main">
              people
            </Box>{' '}
            who use them.
          </Typography>
          <Typography
            variant="body1"
            lineHeight={1.8}
            sx={(theme) => ({ color: alpha(theme.palette.text.primary, 0.8) })}
          >
            I&apos;m a <Strong>Frontend Engineer</Strong> at{' '}
            <Strong>Citadel</Strong>, building the research tools investors use
            every day. Before that I was <Strong>Lead UI Engineer</Strong> at
            Tutor Intelligence, designing robot interfaces through user testing
            and shipping the startup&apos;s first factory deployment, and I
            built conversational-AI tooling for students at MIT App Inventor.
          </Typography>
          <Typography
            variant="body1"
            lineHeight={1.8}
            mt={2}
            sx={(theme) => ({ color: alpha(theme.palette.text.primary, 0.8) })}
          >
            I hold an <Strong>M.S. in EECS from MIT</Strong>. Outside work I
            ship full-stack products end to end, from a Rust API with a React
            Native app to a Next.js and PostgreSQL wiki.
          </Typography>

          <Box display="flex" flexWrap="wrap" gap={1.5} mt={3}>
            <Button
              href={`mailto:${EMAIL}`}
              variant="contained"
              color="secondary"
              startIcon={<EmailIcon />}
              sx={{ borderRadius: '999px', textTransform: 'none', px: 2.5 }}
            >
              {EMAIL}
            </Button>
            <Button
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="inherit"
              startIcon={<LinkedInIcon />}
              sx={{
                color: 'text.primary',
                borderRadius: '999px',
                textTransform: 'none',
                px: 2.5,
              }}
            >
              LinkedIn
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Grid container spacing={2}>
            {highlights.map(({ icon, title, desc }) => (
              <Grid item xs={12} sm={4} key={title}>
                <HighlightCard>
                  <Box color="secondary.main" mb={1} display="flex">
                    {icon}
                  </Box>
                  <Typography
                    color="text.primary"
                    fontWeight={700}
                    fontSize="0.95rem"
                  >
                    {title}
                  </Typography>
                  <Typography
                    fontSize="0.85rem"
                    sx={(theme) => ({
                      color: alpha(theme.palette.text.primary, 0.7),
                    })}
                  >
                    {desc}
                  </Typography>
                </HighlightCard>
              </Grid>
            ))}
          </Grid>
          <Grid container spacing={{ xs: 2, md: 4 }} mt={{ xs: 1, md: 2 }}>
            {skillGroups.map(({ label, skills }) => (
              <Grid item xs={12} md={4} key={label}>
                <Typography
                  variant="overline"
                  fontWeight={700}
                  letterSpacing="0.15em"
                  sx={(theme) => ({
                    color: alpha(theme.palette.text.primary, 0.7),
                  })}
                >
                  {label}
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1} mt={0.5}>
                  {skills.map((skill) => (
                    <SkillChip key={skill} label={skill} />
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </HomePageSection>
  );
};
export default AboutMeSection;

const Portrait: FC = () => (
  <PortraitContainer>
    <PortraitRing />
    <PortraitImage
      src={profile}
      width={700}
      height={700}
      alt="Portrait of Tommy Heng"
    />
  </PortraitContainer>
);

const Strong = styled('strong')(({ theme }) => ({
  color: theme.palette.text.primary,
}));

const PortraitContainer = styled('div')(({ theme }) => ({
  width: 'min(300px, 70vw)',
  aspectRatio: '1 / 1',
  position: 'relative',
  marginRight: '20px',
  marginBottom: '20px',
  [theme.breakpoints.up('md')]: { width: '340px' },
}));

const PortraitRing = styled('div')(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  transform: 'translate(20px, 20px)',
  border: `3px solid ${theme.palette.secondary.main}`,
  borderRadius: '16px',
}));

const PortraitImage = styled('img')(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  borderRadius: '16px',
  boxShadow: `0 20px 50px ${alpha(theme.palette.common.black, 0.45)}`,
}));

const HighlightCard = styled(Box)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(2),
  borderRadius: '12px',
  background: alpha(theme.palette.text.primary, 0.05),
  border: `1px solid ${alpha(theme.palette.text.primary, 0.1)}`,
  transition: 'border-color 0.2s, transform 0.2s',
  '&:hover': {
    borderColor: alpha(theme.palette.secondary.main, 0.7),
    transform: 'translateY(-3px)',
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight: 600,
  background: alpha(theme.palette.secondary.main, 0.18),
  border: `1px solid ${alpha(theme.palette.secondary.main, 0.6)}`,
}));
