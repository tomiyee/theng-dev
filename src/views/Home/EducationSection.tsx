import { Box, Chip, Stack, Typography, alpha, styled } from '@mui/material';
import { SchoolOutlined } from '@mui/icons-material';
import HomePageSection from './HomePageSection';

interface Degree {
  degree: string;
  field: string;
  year: string;
  gpa: string;
}

const degrees: Degree[] = [
  {
    degree: 'Master of Science',
    field: 'Electrical Engineering and Computer Science',
    year: '2023',
    gpa: '5.0 / 5.0 GPA',
  },
  {
    degree: 'Bachelor of Science',
    field: 'Electrical Engineering and Computer Science',
    year: '2022',
    gpa: '5.0 / 5.0 GPA',
  },
];

const coursework = [
  'Advanced Algorithms',
  'Software Engineering',
  'Frontend Software Studio',
  'Advanced Natural Language Processing',
  'Engineering Interactive Technologies',
  'Computer Systems Engineering',
  'Computational Structures',
  'Embedded Systems',
  'Signal Processing',
  'MIT Web.Lab',
];

const EducationSection: React.FC = () => (
  <HomePageSection
    eyebrow="Where I studied"
    title="Education"
    subtitle="Bachelor's and master's degrees in computer science from MIT, with a perfect GPA in both."
    id="education"
    componentProps={{ sx: { bgcolor: 'background.default' } }}
  >
    <Card width="100%" maxWidth="960px" spacing={3}>
      <Stack direction="row" spacing={2.5} alignItems="center">
        <IconBox>
          <SchoolOutlined fontSize="large" />
        </IconBox>
        <Box>
          <Typography variant="h5" fontSize={{ xs: '1.2rem', md: '1.4rem' }}>
            Massachusetts Institute of Technology
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Cambridge, MA
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={2}>
        {degrees.map(({ degree, field, year, gpa }) => (
          <DegreeRow
            key={degree}
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1}
          >
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                {degree}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {field}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip label={gpa} color="secondary" size="small" />
              <Typography variant="body2" fontWeight={600}>
                {year}
              </Typography>
            </Stack>
          </DegreeRow>
        ))}
      </Stack>

      <Box>
        <Typography
          variant="overline"
          color="secondary.main"
          fontWeight={700}
          letterSpacing="0.12em"
          display="block"
          mb={1}
        >
          Relevant coursework
        </Typography>
        <Box display="flex" flexWrap="wrap" gap={1}>
          {coursework.map((course) => (
            <Chip key={course} label={course} size="small" variant="outlined" />
          ))}
        </Box>
      </Box>
    </Card>
  </HomePageSection>
);

export default EducationSection;

const Card = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '16px',
  background: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  boxShadow: `0 20px 40px ${alpha(theme.palette.common.black, 0.08)}`,
  [theme.breakpoints.up('md')]: { padding: theme.spacing(3.5) },
}));

const IconBox = styled(Box)(({ theme }) => ({
  flexShrink: 0,
  width: 64,
  height: 64,
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.secondary.main,
  background: alpha(theme.palette.secondary.main, 0.12),
}));

const DegreeRow = styled(Stack)(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  borderLeft: `3px solid ${theme.palette.secondary.main}`,
}));
