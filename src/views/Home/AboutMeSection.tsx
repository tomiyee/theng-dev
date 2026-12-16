import {
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  Typography,
  alpha,
  styled,
} from '@mui/material';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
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
    desc: 'Production React and TypeScript apps, from web to mobile.',
  },
  {
    icon: <DesignServicesIcon />,
    title: 'UX Focus',
    desc: 'User-centric interfaces, from research to polished prototypes.',
  },
  {
    icon: <AccessibilityNewIcon />,
    title: 'Accessibility',
    desc: 'Making technology approachable and inclusive for everyone.',
  },
];

const skillGroups: { label: string; skills: string[] }[] = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS'],
  },
  {
    label: 'Frameworks & Tools',
    skills: ['React', 'React Native', 'Node.js', 'Material UI', 'Vite', 'Git'],
  },
];

const AboutMeSection: FC = () => {
  return (
    <HomePageSection
      light
      eyebrow="Who I am"
      title="About Me"
      id="about"
      componentProps={{
        sx: (theme) => ({
          background: `radial-gradient(circle at 15% 20%, ${alpha(
            theme.palette.secondary.main,
            0.18,
          )} 0%, transparent 45%), ${theme.palette.primary.main}`,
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
            color="common.white"
            fontSize={{ xs: '1.8rem', md: '2.2rem' }}
            pb={2}
          >
            Designing technology that{' '}
            <Box component="span" color="secondary.light">
              everyone
            </Box>{' '}
            can use.
          </Typography>
          <Typography
            variant="body1"
            lineHeight={1.8}
            sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.8) })}
          >
            I am a <Strong>Frontend Engineer</Strong> with a{' '}
            <Strong>UX focus</Strong>, currently at <Strong>Citadel</Strong>{' '}
            building research tools for investors. I have a background in
            crafting user-centric digital experiences and a passion for
            accessible design. My mission is to make technology accessible, and
            I thrive on the challenge of blending cutting-edge technology with
            intuitive design.
          </Typography>

          <Grid container spacing={2} mt={2}>
            {highlights.map(({ icon, title, desc }) => (
              <Grid item xs={12} sm={4} key={title}>
                <HighlightCard>
                  <Box color="secondary.light" mb={1} display="flex">
                    {icon}
                  </Box>
                  <Typography
                    color="common.white"
                    fontWeight={700}
                    fontSize="0.95rem"
                  >
                    {title}
                  </Typography>
                  <Typography
                    fontSize="0.85rem"
                    sx={(theme) => ({
                      color: alpha(theme.palette.common.white, 0.65),
                    })}
                  >
                    {desc}
                  </Typography>
                </HighlightCard>
              </Grid>
            ))}
          </Grid>

          <Stack spacing={2} mt={4}>
            {skillGroups.map(({ label, skills }) => (
              <Box key={label}>
                <Typography
                  variant="overline"
                  fontWeight={700}
                  letterSpacing="0.15em"
                  sx={(theme) => ({
                    color: alpha(theme.palette.common.white, 0.6),
                  })}
                >
                  {label}
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1} mt={0.5}>
                  {skills.map((skill) => (
                    <SkillChip key={skill} label={skill} />
                  ))}
                </Box>
              </Box>
            ))}
          </Stack>

          <Box display="flex" flexWrap="wrap" gap={1.5} mt={4}>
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
                color: 'common.white',
                borderRadius: '999px',
                textTransform: 'none',
                px: 2.5,
              }}
            >
              LinkedIn
            </Button>
          </Box>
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
  color: theme.palette.common.white,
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
  background: alpha(theme.palette.common.white, 0.05),
  border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
  transition: 'border-color 0.2s, transform 0.2s',
  '&:hover': {
    borderColor: alpha(theme.palette.secondary.main, 0.7),
    transform: 'translateY(-3px)',
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.common.white,
  fontWeight: 600,
  background: alpha(theme.palette.secondary.main, 0.18),
  border: `1px solid ${alpha(theme.palette.secondary.main, 0.6)}`,
}));
