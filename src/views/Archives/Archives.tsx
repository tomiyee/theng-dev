import {
  Box,
  IconButton,
  Stack,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import DynamicGrid from '../../components/DynamicGrid';
import HomePageSection from '../Home/HomePageSection';
import {
  BrowserFrame,
  CardRoot,
  ProjectImage,
  TagList,
} from '../../components/ProjectCard';
import { Project, projectsByNewest } from '../../data/projects';
import { linkLabel, linkToIcon } from '../../utils/links';

const ArchiveItem: React.FC<{ project: Project }> = ({ project }) => {
  const { title, label, description, date, image, tags, links } = project;
  return (
    <CardRoot spacing={1.5} height="100%" sx={{ padding: 2.5 }}>
      {image && (
        <BrowserFrame>
          <ProjectImage src={image} alt={`${title} screenshot`} />
        </BrowserFrame>
      )}
      <Typography
        variant="overline"
        color="secondary.light"
        fontWeight={700}
        letterSpacing="0.12em"
        lineHeight={1.4}
      >
        {date} · {label}
      </Typography>
      <Typography
        variant="h5"
        component="h3"
        color="common.white"
        mt="0 !important"
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        lineHeight={1.7}
        flex={1}
        sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.75) })}
      >
        {description}
      </Typography>
      <TagList tags={tags} />
      {links.length > 0 && (
        <Box display="flex" gap={0.5} ml={-1}>
          {links.map((link) => (
            <IconButton
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${linkLabel(link.type)}: ${title}`}
              title={linkLabel(link.type)}
              sx={{ color: 'secondary.light' }}
            >
              {linkToIcon[link.type]}
            </IconButton>
          ))}
        </Box>
      )}
    </CardRoot>
  );
};

const Archives = () => {
  const theme = useTheme();
  return (
    <Box component="main" sx={{ background: theme.palette.primary.dark }}>
      <HomePageSection
        light
        eyebrow="Archive"
        title="All Projects"
        subtitle="Everything I have built, newest first."
        id="all-projects"
        componentProps={{ pt: { xs: 8, md: 10 } }}
      >
        <Stack width="100%">
          <DynamicGrid spacing={3} elementWidth={320}>
            {projectsByNewest.map((project) => (
              <ArchiveItem project={project} key={project.title} />
            ))}
          </DynamicGrid>
        </Stack>
      </HomePageSection>
    </Box>
  );
};

export default Archives;
