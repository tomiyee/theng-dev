import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
  alpha,
  styled,
  useTheme,
} from '@mui/material';
import { GitHub, Language, YouTube } from '@mui/icons-material';
import { ReactNode } from 'react';
import HomePageSection from './HomePageSection';
import appInventorImage from '../../assets/projects/app-inventor.png';
import tutorIntelligenceImage from '../../assets/projects/tutor-intelligence.png';
import conservationXLabsImage from '../../assets/projects/conservation-x-labs.png';
import citadelImage from '../../assets/projects/citadel.svg';
import plotArmorWikiImage from '../../assets/projects/plot-armor-wiki.png';

interface FeaturedProject {
  title: string;
  label: string;
  description: string;
  image: string;
  tags: string[];
  links?: { label: string; href: string; icon: ReactNode }[];
}

const projects: FeaturedProject[] = [
  {
    title: 'Citadel',
    label: 'Finance · Research Platforms',
    description:
      'As a Frontend Software Engineer at Citadel, I build the research tools investors use every day. I built Research Home, a unified interface consolidating nine standalone apps, which increased overall usage by 17%. I also built a Markdown notes editor accessible to AI agents, a guidance analysis app with AI-generated summaries, and an offline-capable React Native app for investors on the road.',
    image: citadelImage,
    tags: ['React', 'React Native', 'TypeScript', 'AI Tooling'],
  },
  {
    title: 'PlotArmor Wiki',
    label: 'Full-Stack · Side Project',
    description:
      'PlotArmor is a spoiler-safe wiki for books and TV series. Readers set the chapter they have reached, and every page, search result, and link shows the story only up to that point. I built it end-to-end, including chapter-versioned page content, inline citations, and an admin toolkit.',
    image: plotArmorWikiImage,
    tags: ['TypeScript', 'Next.js', 'PostgreSQL'],
    links: [
      {
        label: 'Visit site',
        href: 'https://plot-armor-wiki.vercel.app',
        icon: <Language />,
      },
      {
        label: 'View code',
        href: 'https://github.com/tomiyee/plot-armor-wiki',
        icon: <GitHub />,
      },
    ],
  },
  {
    title: 'Tutor Intelligence Inc.',
    label: 'Robotics · UX Redesign',
    description:
      'At Tutor Intelligence, I led the conceptual redesign to improve the accessibility of modern robotics technology for small and medium-sized businesses. By leveraging computer vision technology, we can maximize flexibility and improve the availability of automation technologies.',
    image: tutorIntelligenceImage,
    tags: ['UX Design', 'Robotics', 'Computer Vision'],
  },
  {
    title: 'MIT App Inventor',
    label: 'Conversational AI · Education',
    description:
      'With MIT App Inventor, I designed and engineered a visual programming interface for building custom apps on conversational agents like Amazon Alexa. I also led workshops on AI and early language models for local middle and high-school students!',
    image: appInventorImage,
    tags: ['Visual Programming', 'Amazon Alexa', 'Workshops'],
    links: [
      {
        label: 'Watch demo',
        href: 'https://youtu.be/iXBDavQc29s?si=gLO9awtCWngQL1gq',
        icon: <YouTube />,
      },
    ],
  },
  {
    title: 'Conservation X. Labs',
    label: 'Conservation Tech · ML Tooling',
    description:
      'At Conservation X. Labs, I developed and implemented the user interface for training and utilizing computer vision models for use in tracking the population of endangered species.',
    image: conservationXLabsImage,
    tags: ['Frontend', 'Computer Vision', 'ML Tooling'],
  },
];

const ProjectsSection: React.FC = () => {
  const theme = useTheme();
  return (
    <HomePageSection
      light
      eyebrow="Selected work"
      title="Projects"
      subtitle="A few highlights from my work across finance, web apps, robotics, education, and conservation technology."
      id="projects"
      componentProps={{ sx: { background: theme.palette.primary.dark } }}
    >
      <Stack spacing={{ xs: 4, md: 6 }} width="100%">
        {projects.map((project, i) => (
          <ProjectCard project={project} reverse={i % 2 === 1} key={i} />
        ))}
      </Stack>
    </HomePageSection>
  );
};
export default ProjectsSection;

const ProjectCard: React.FC<{ project: FeaturedProject; reverse: boolean }> = ({
  project,
  reverse,
}) => {
  const { title, label, description, image, tags, links } = project;
  return (
    <CardRoot
      direction={{ xs: 'column', md: reverse ? 'row-reverse' : 'row' }}
      spacing={{ xs: 3, md: 5 }}
      alignItems="center"
    >
      <Box flex={1.1} width="100%">
        <BrowserFrame>
          <Box display="flex" gap="6px" px={1.5} py={1}>
            <Dot />
            <Dot />
            <Dot />
          </Box>
          <Box
            component="img"
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            display="block"
            width="100%"
            sx={{
              aspectRatio: '16 / 10',
              objectFit: 'cover',
              objectPosition: 'top',
            }}
          />
        </BrowserFrame>
      </Box>
      <Stack flex={1} spacing={2} width="100%">
        <Typography
          variant="overline"
          color="secondary.light"
          fontWeight={700}
          letterSpacing="0.15em"
          lineHeight={1.4}
        >
          {label}
        </Typography>
        <Typography
          variant="h4"
          color="common.white"
          fontSize={{ xs: '1.5rem', md: '1.9rem' }}
          mt="0 !important"
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          lineHeight={1.75}
          sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.75) })}
        >
          {description}
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={1}>
          {tags.map((tag) => (
            <TagChip key={tag} label={tag} size="small" />
          ))}
        </Box>
        {links && (
          <Box display="flex" gap={1.5} pt={1}>
            {links.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                color="secondary"
                startIcon={link.icon}
                sx={{ borderRadius: '999px', textTransform: 'none', px: 2.5 }}
              >
                {link.label}
              </Button>
            ))}
          </Box>
        )}
      </Stack>
    </CardRoot>
  );
};

const CardRoot = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '20px',
  background: `linear-gradient(145deg, ${alpha(
    theme.palette.primary.main,
    0.9,
  )}, ${alpha(theme.palette.primary.main, 0.4)})`,
  border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.25)}`,
  transition: 'transform 0.25s, border-color 0.25s',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: alpha(theme.palette.secondary.main, 0.5),
  },
  [theme.breakpoints.up('md')]: { padding: theme.spacing(4) },
}));

const BrowserFrame = styled(Box)(({ theme }) => ({
  borderRadius: '12px',
  overflow: 'hidden',
  background: theme.palette.primary.dark,
  border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,
  boxShadow: `0 12px 30px ${alpha(theme.palette.common.black, 0.4)}`,
}));

const Dot = styled('span')(({ theme }) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  background: alpha(theme.palette.common.white, 0.25),
}));

const TagChip = styled(Chip)(({ theme }) => ({
  color: alpha(theme.palette.common.white, 0.9),
  fontWeight: 600,
  background: alpha(theme.palette.common.white, 0.06),
  border: `1px solid ${alpha(theme.palette.common.white, 0.15)}`,
}));
