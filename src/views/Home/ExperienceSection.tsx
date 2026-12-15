import { Box, Chip, Stack, Typography, alpha, styled } from '@mui/material';
import HomePageSection from './HomePageSection';
import appInventorImage from '../../assets/projects/app-inventor.png';
import tutorIntelligenceImage from '../../assets/projects/tutor-intelligence.png';
import conservationXLabsImage from '../../assets/projects/conservation-x-labs.png';
import citadelImage from '../../assets/projects/citadel.svg';

interface Experience {
  company: string;
  focus: string;
  description: string;
  image: string;
  tags: string[];
}

const experiences: Experience[] = [
  {
    company: 'Citadel',
    focus: 'Frontend Software Engineer · Research Platforms',
    description:
      'I build the research tools investors use every day. I built Research Home, a unified interface consolidating nine standalone apps, which increased overall usage by 17%. I also built a Markdown notes editor accessible to AI agents, a guidance analysis app with AI-generated summaries, and an offline-capable React Native app for investors on the road.',
    image: citadelImage,
    tags: ['React', 'React Native', 'TypeScript', 'AI Tooling'],
  },
  {
    company: 'Tutor Intelligence Inc.',
    focus: 'Robotics · UX Redesign',
    description:
      'I led the conceptual redesign to improve the accessibility of modern robotics technology for small and medium-sized businesses. By leveraging computer vision technology, we can maximize flexibility and improve the availability of automation technologies.',
    image: tutorIntelligenceImage,
    tags: ['UX Design', 'Robotics', 'Computer Vision'],
  },
  {
    company: 'MIT App Inventor',
    focus: 'Conversational AI · Education',
    description:
      'I designed and engineered a visual programming interface for building custom apps on conversational agents like Amazon Alexa. I also led workshops on AI and early language models for local middle and high-school students!',
    image: appInventorImage,
    tags: ['Visual Programming', 'Amazon Alexa', 'Workshops'],
  },
  {
    company: 'Conservation X. Labs',
    focus: 'Conservation Tech · ML Tooling',
    description:
      'I developed and implemented the user interface for training and utilizing computer vision models for use in tracking the population of endangered species.',
    image: conservationXLabsImage,
    tags: ['Frontend', 'Computer Vision', 'ML Tooling'],
  },
];

const ExperienceSection: React.FC = () => (
  <HomePageSection
    eyebrow="Where I've worked"
    title="Experience"
    subtitle="Roles across finance, robotics, education, and conservation technology."
    id="experience"
    componentProps={{ sx: { background: '#f4f5f9' } }}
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
  experience: { company, focus, description, image, tags },
}) => (
  <CardRoot direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 3 }}>
    <Logo>
      <Box
        component="img"
        src={image}
        alt={`${company} logo`}
        loading="lazy"
        width="100%"
        height="100%"
        sx={{ objectFit: 'cover' }}
      />
    </Logo>
    <Stack spacing={1.25} flex={1} minWidth={0}>
      <Box>
        <Typography
          variant="h5"
          color="primary.main"
          fontSize={{ xs: '1.2rem', md: '1.35rem' }}
        >
          {company}
        </Typography>
        <Typography
          variant="overline"
          color="secondary.main"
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
        sx={(theme) => ({ color: alpha(theme.palette.primary.main, 0.8) })}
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
  background: theme.palette.common.white,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
  borderLeft: `4px solid ${theme.palette.secondary.main}`,
  boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.06)}`,
  transition: 'transform 0.25s, box-shadow 0.25s',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 14px 32px ${alpha(theme.palette.primary.main, 0.12)}`,
  },
  [theme.breakpoints.up('md')]: { padding: theme.spacing(3.5) },
}));

const Logo = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  width: 96,
  height: 96,
  borderRadius: '12px',
  overflow: 'hidden',
  background: theme.palette.primary.main,
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  [theme.breakpoints.down('sm')]: { width: 72, height: 72 },
}));

const TagChip = styled(Chip)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 600,
  background: alpha(theme.palette.secondary.main, 0.08),
  border: `1px solid ${alpha(theme.palette.secondary.main, 0.2)}`,
}));
