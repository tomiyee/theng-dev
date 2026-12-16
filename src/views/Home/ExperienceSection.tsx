import { Box, Chip, Stack, Typography, alpha, styled } from '@mui/material';
import HomePageSection from './HomePageSection';
import appInventorLogo from '../../assets/logos/app-inventor.svg';
import tutorIntelligenceLogo from '../../assets/logos/tutor-intelligence.webp';
import conservationXLabsLogo from '../../assets/logos/conservation-x-labs.svg';
import citadelLogo from '../../assets/logos/citadel.svg';

type EmploymentType = 'Full-time' | 'Internship' | 'Research';

interface Experience {
  company: string;
  title: string;
  type: EmploymentType;
  /** ISO year-month, e.g. '2024-09'. */
  start: string;
  /** ISO year-month, or 'Present'. */
  end: string;
  focus: string;
  description: string;
  /** A measurable outcome, taken from the resume. */
  impact: string;
  logo: string;
  tags: string[];
}

const experiences: Experience[] = [
  {
    company: 'Citadel',
    title: 'Frontend Software Engineer',
    type: 'Full-time',
    start: '2024-09',
    end: 'Present',
    focus: 'Research Platforms',
    description:
      'I build the research tools investors use every day: Research Home, a unified interface consolidating nine standalone apps; a Markdown notes editor accessible to AI agents; a guidance analysis app with AI-generated summaries; and an offline-capable React Native app for investors on the road.',
    impact:
      'Research Home raised overall usage by 17% and weekly usage of three tools by 190% on average; the notes editor supported migrating 900+ notebooks from 200+ investors.',
    logo: citadelLogo,
    tags: ['React', 'React Native', 'TypeScript', 'AI Tooling'],
  },
  {
    company: 'Tutor Intelligence',
    title: 'Lead UI Engineer',
    type: 'Full-time',
    start: '2022-05',
    end: '2024-09',
    focus: 'Robotics · UX',
    description:
      'I led the design of internal and customer-facing robot interfaces, running rounds of user testing and weekly design reviews with the graphic design and sales teams to make robotics accessible to small and medium-sized businesses.',
    impact:
      "Led the deployment of the startup's first product release at a manufacturing facility.",
    logo: tutorIntelligenceLogo,
    tags: ['React', 'TypeScript', 'UX Design', 'Robotics'],
  },
  {
    company: 'Conservation X Labs',
    title: 'Frontend Software Engineer Intern',
    type: 'Internship',
    start: '2022-01',
    end: '2022-01',
    focus: 'Conservation Tech · ML Tooling',
    description:
      'I developed user interfaces for training and using computer vision models that track populations of endangered species.',
    impact:
      'Let conservation organizations bring AI and computer vision models onto their sentinel cameras.',
    logo: conservationXLabsLogo,
    tags: ['Frontend', 'Computer Vision', 'ML Tooling'],
  },
  {
    company: 'MIT App Inventor',
    title: 'Engineering Researcher',
    type: 'Research',
    start: '2018-09',
    end: '2021-12',
    focus: 'Conversational AI · Education',
    description:
      'I designed and engineered a visual programming interface for building apps on conversational agents like Amazon Alexa and Google Home, and presented it at the 10th Annual MIT App Inventor Summit.',
    impact:
      'Led week-long workshops twice a semester for 20+ local high school students on computational thinking and conversational AI.',
    logo: appInventorLogo,
    tags: ['Visual Programming', 'Amazon Alexa', 'Workshops'],
  },
];

const parseMonth = (value: string): Date => {
  if (value === 'Present') return new Date();
  const [year, month] = value.split('-').map(Number);
  return new Date(year, month - 1);
};

const formatMonth = (value: string): string =>
  value === 'Present'
    ? value
    : parseMonth(value).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });

const formatRange = (start: string, end: string): string =>
  start === end
    ? formatMonth(start)
    : `${formatMonth(start)} – ${formatMonth(end)}`;

/** Inclusive length of a role, e.g. "2 yrs 4 mos". */
const formatDuration = (start: string, end: string): string => {
  const from = parseMonth(start);
  const to = parseMonth(end);
  const total =
    (to.getFullYear() - from.getFullYear()) * 12 +
    (to.getMonth() - from.getMonth()) +
    1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ');
};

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
  experience: {
    company,
    title,
    type,
    start,
    end,
    focus,
    description,
    impact,
    logo,
    tags,
  },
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
          {title}
        </Typography>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.9) })}
        >
          {company}
        </Typography>
        <Typography
          variant="body2"
          sx={(theme) => ({ color: alpha(theme.palette.common.white, 0.6) })}
        >
          {formatRange(start, end)} · {formatDuration(start, end)} · {type}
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
      <Impact variant="body2">{impact}</Impact>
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

const Impact = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  lineHeight: 1.6,
  paddingLeft: theme.spacing(1.5),
  borderLeft: `3px solid ${theme.palette.secondary.main}`,
}));
