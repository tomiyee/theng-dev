import { Box, Button, Stack, useTheme } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import HomePageSection from './HomePageSection';
import ProjectCard from '../../components/ProjectCard';
import { featuredProjects } from '../../data/projects';

const ProjectsSection: React.FC = () => {
  const theme = useTheme();
  return (
    <HomePageSection
      light
      eyebrow="Side projects"
      title="Projects"
      subtitle="Products I design, build, and ship on my own time."
      id="projects"
      componentProps={{ sx: { background: theme.palette.primary.dark } }}
    >
      <Stack spacing={{ xs: 4, md: 6 }} width="100%">
        {featuredProjects.map((project, i) => (
          <ProjectCard
            project={project}
            reverse={i % 2 === 1}
            key={project.title}
          />
        ))}
      </Stack>
      <Box pt={{ xs: 4, md: 6 }}>
        <Button
          component={RouterLink}
          to="/projects"
          variant="outlined"
          color="secondary"
          endIcon={<ArrowForward />}
          sx={{
            borderRadius: '999px',
            textTransform: 'none',
            px: 3,
            border: 2,
            borderColor: 'secondary.light',
            color: 'common.white',
            '&:hover': { border: 2, borderColor: 'common.white' },
          }}
        >
          See all projects
        </Button>
      </Box>
    </HomePageSection>
  );
};
export default ProjectsSection;
