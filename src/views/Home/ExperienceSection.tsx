import { Box, Chip, Stack, Typography, alpha, styled } from '@mui/material';
import HomePageSection from './HomePageSection';
import appInventorLogo from '../../assets/logos/app-inventor.svg';
import tutorIntelligenceLogo from '../../assets/logos/tutor-intelligence.webp';
import conservationXLabsLogo from '../../assets/logos/conservation-x-labs.svg';
import citadelLogo from '../../assets/logos/citadel.svg';

interface Experience {
  company: string;
  focus: string;
  description: string;
  logo: string;
  tags: string[];
}

const experiences: Experience[] = [
  {
    company: 'Citadel',
    focus: 'Frontend Software Engineer · Research Platforms',
    description:
      'I build the research tools investors use every day. I built Research Home, a unified interface consolidating nine standalone apps, which increased overall usage by 17%. I also built a Markdown notes editor accessible to AI agents, a guidance analysis app with AI-generated summaries, and an offline-capable React Native app for investors on the road.',
    logo: citadelLogo,
    tags: ['React', 'React Native', 'TypeScript', 'AI Tooling'],
  },
  {
    company: 'Tutor Intelligence Inc.',
    focus: 'Robotics · UX Redesign',
    description:
      'I led the conceptual redesign to improve the accessibility of modern robotics technology for small and medium-sized businesses. By leveraging computer vision technology, we can maximize flexibility and improve the availability of automation technologies.',
    logo: tutorIntelligenceLogo,
    tags: ['UX Design', 'Robotics', 'Computer Vision'],
  },
  {
    company: 'MIT App Inventor',
    focus: 'Conversational AI · Education',
    description:
      'I designed and engineered a visual programming interface for building custom apps on conversational agents like Amazon Alexa. I also led workshops on AI and early language models for local middle and high-school students!',
    logo: appInventorLogo,
    tags: ['Visual Programming', 'Amazon Alexa', 'Workshops'],
  },
  {
    company: 'Conservation X. Labs',
    focus: 'Conservation Tech · ML Tooling',
    description:
      'I developed and implemented the user interface for training and utilizing computer vision models for use in tracking the population of endangered species.',
    logo: conservationXLabsLogo,
    tags: ['Frontend', 'Computer Vision', 'ML Tooling'],
  },
];

const ExperienceSection: React.FC = () => (
  <HomePageSection
    light
    eyebrow="Where I've worked"
    title="Experience"
    subtitle="Roles across finance, robotics, education, and conservation technology."
    id="experience"
    componentProps={{
      sx: (theme) => ({
        background: `radial-gradient(circle at 85% 15%, ${alpha(
          theme.palette.secondary.main,
          0.14,
        )} 0%, transparent 45%), ${theme.palette.primary.main}`,
      }),
    }}
  >
    <Stack spacing={{ xs: 2.5, md: 3 }} width="100%" maxWidth="960px">
      {experiences.map((exp) => (
        <ExperienceCard key={exp.company} experience={exp} />
      ))}
    </Stack>
  </HomePageSection>
);
export default ExperienceSection;

const ExperienceCard: React.FC<{ experience: Experience }> = ({
  experience: { company, focus, description, logo, tags },
}) => (
  <CardRoot direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 3 }}>
    <Logo>
      <Box
        component="img"
        src={logo}
        alt={`${company} logo`}
        loading="lazy"
        width="100%"
        height="100%"
        sx={{ objectFit: 'contain' }}
      />
    </Logo>
    <Stack spacing={1.25} flex={1} minWidth={0}>
      <Box>
        <Typography
          variant="h5"
          color="common.white"
          fontSize={{ xs: '1.2rem', md: '1.35rem' }}
        >
          {company}
        </Typography>
        <Typography
          variant="overline"
          color="secondary.light"
          fontWeight={700}
          letterSpacing="0.12em"
          lineHeight={1.5}
          display="block"
        >
          {focus}
        </Typography>
      </Box>
      <Typography
        variant="body1"
        lineHeight={1.7}
        sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.75) })}
      >
        {description}
      </Typography>
      <Box display="flex" flexWrap="wrap" gap={1} pt={0.5}>
        {tags.map((tag) => (
          <TagChip key={tag} label={tag} size="small" />
        ))}
      </Box>
    </Stack>
  </CardRoot>
);

const CardRoot = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '16px',
  background: alpha(theme.palette.primary.dark, 0.55),
  border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.2)}`,
  transition: 'transform 0.25s, border-color 0.25s',
  '&:hover': {
    transform: 'translateY(-2px)',
    borderColor: alpha(theme.palette.secondary.main, 0.5),
  },
  [theme.breakpoints.up('md')]: { padding: theme.spacing(3.5) },
}));

const Logo = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  width: 96,
  height: 96,
  borderRadius: '12px',
  overflow: 'hidden',
  padding: theme.spacing(1.5),
  boxSizing: 'border-box',
  background: theme.palette.common.white,
  border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,
  [theme.breakpoints.down('sm')]: { width: 72, height: 72 },
}));

const TagChip = styled(Chip)(({ theme }) => ({
  color: alpha(theme.palette.common.white, 0.9),
  fontWeight: 600,
  background: alpha(theme.palette.common.white, 0.06),
  border: `1px solid ${alpha(theme.palette.common.white, 0.15)}`,
}));
