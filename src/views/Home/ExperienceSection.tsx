import { Box, Chip, Stack, Typography, styled } from '@mui/material';
import { FC } from 'react';
import HomePageSection from './HomePageSection';
import experienceData from '../../assets/experience-data.json';

interface Experience {
  role: string;
  company: string;
  location: string;
  dates: string;
  highlights: string[][];
  skills: string[];
}

const experiences: Experience[] = experienceData;

const ExperienceSection: FC = () => (
  <HomePageSection title="Experience" id="experience">
    <Stack spacing={5} width="100%" maxWidth="md">
      {experiences.map((exp) => (
        <ExperienceCard key={`${exp.company}-${exp.role}`}>
          <Typography variant="h4" component="h3">
            {exp.role} &middot; <strong>{exp.company}</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary" pb={1}>
            {exp.dates} &middot; {exp.location}
          </Typography>
          <Box component="ul" m={0} pl={3}>
            {exp.highlights.map(([title, text]) => (
              <Typography component="li" variant="body1" key={title} pb={0.5}>
                <strong>{title}:</strong> {text}
              </Typography>
            ))}
          </Box>
          <Box display="flex" flexWrap="wrap" gap={1} pt={1}>
            {exp.skills.map((skill) => (
              <Chip key={skill} size="small" label={skill} />
            ))}
          </Box>
        </ExperienceCard>
      ))}
    </Stack>
  </HomePageSection>
);

export default ExperienceSection;

const ExperienceCard = styled('article')(({ theme }) => ({
  borderLeft: `4px solid ${theme.palette.secondary.main}`,
  paddingLeft: theme.spacing(3),
}));
