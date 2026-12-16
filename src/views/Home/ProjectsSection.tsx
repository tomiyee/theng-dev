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
import { GitHub, Language } from '@mui/icons-material';
import { ReactNode } from 'react';
import HomePageSection from './HomePageSection';
import plotArmorWikiImage from '../../assets/projects/plot-armor-wiki.png';
import fareShareImage from '../../assets/projects/fareshare.png';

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
    title: 'PlotArmor Wiki',
    label: 'Full-Stack · Web App',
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
    title: 'FareShare',
    label: 'Full-Stack · Mobile App',
    description:
      'FareShare splits shared expenses between friends. Groups keep trips, flats, and dinners separate, expenses support custom splits, and balances are tracked per currency so settling up takes seconds. It pairs a Rust API with an Expo / React Native app and a React landing page.',
    image: fareShareImage,
    tags: ['Rust', 'Axum', 'PostgreSQL', 'React Native'],
    links: [
      {
        label: 'Visit site',
        href: 'https://fareshare.theng.dev',
        icon: <Language />,
      },
      {
        label: 'View code',
        href: 'https://github.com/tomiyee/FareShare',
        icon: <GitHub />,
      },
    ],
  },
];

const ProjectsSection: React.FC = () => {
  const theme = useTheme();
  return (
    <HomePageSection
      eyebrow="Side projects"
      title="Projects"
      subtitle="Products I design, build, and ship on my own time."
      id="projects"
      componentProps={{ sx: { background: theme.palette.background.paper } }}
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
          color="secondary.main"
          fontWeight={700}
          letterSpacing="0.15em"
          lineHeight={1.4}
        >
          {label}
        </Typography>
        <Typography
          variant="h4"
          color="text.primary"
          fontSize={{ xs: '1.5rem', md: '1.9rem' }}
          mt="0 !important"
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          lineHeight={1.75}
          sx={(theme) => ({ color: alpha(theme.palette.text.primary, 0.75) })}
        >
          {description}
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={1}>
          {tags.map((tag) => (
            <TagChip key={tag} label={tag} size="small" />
          ))}
        </Box>
        {links && (
          <Box display="flex" flexWrap="wrap" gap={1.5} pt={1}>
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
    theme.palette.background.default,
    0.9,
  )}, ${alpha(theme.palette.background.default, 0.4)})`,
  border: `1px solid ${alpha(theme.palette.text.primary, 0.08)}`,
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
  background: theme.palette.background.paper,
  border: `1px solid ${alpha(theme.palette.text.primary, 0.12)}`,
  boxShadow: `0 12px 30px ${alpha(theme.palette.common.black, 0.4)}`,
}));

const Dot = styled('span')(({ theme }) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  background: alpha(theme.palette.text.primary, 0.25),
}));

const TagChip = styled(Chip)(({ theme }) => ({
  color: alpha(theme.palette.text.primary, 0.9),
  fontWeight: 600,
  background: alpha(theme.palette.text.primary, 0.06),
  border: `1px solid ${alpha(theme.palette.text.primary, 0.15)}`,
}));
