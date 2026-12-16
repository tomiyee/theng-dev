import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
  alpha,
  styled,
} from '@mui/material';
import { Project } from '../data/projects';
import { linkLabel, linkToIcon } from '../utils/links';

/** Large, alternating card used for featured projects on the home page. */
const ProjectCard: React.FC<{ project: Project; reverse: boolean }> = ({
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
      {image && (
        <Box flex={1.1} width="100%">
          <BrowserFrame>
            <Box display="flex" gap="6px" px={1.5} py={1}>
              <Dot />
              <Dot />
              <Dot />
            </Box>
            <ProjectImage src={image} alt={`${title} screenshot`} />
          </BrowserFrame>
        </Box>
      )}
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
        <TagList tags={tags} />
        {links.length > 0 && (
          <Box display="flex" flexWrap="wrap" gap={1.5} pt={1}>
            {links.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                color="secondary"
                startIcon={linkToIcon[link.type]}
                sx={{ borderRadius: '999px', textTransform: 'none', px: 2.5 }}
              >
                {linkLabel(link.type)}
              </Button>
            ))}
          </Box>
        )}
      </Stack>
    </CardRoot>
  );
};
export default ProjectCard;

export const TagList: React.FC<{ tags: string[] }> = ({ tags }) => (
  <Box display="flex" flexWrap="wrap" gap={1}>
    {tags.map((tag) => (
      <TagChip key={tag} label={tag} size="small" />
    ))}
  </Box>
);

export const ProjectImage: React.FC<{ src: string; alt: string }> = ({
  src,
  alt,
}) => (
  <Box
    component="img"
    src={src}
    alt={alt}
    loading="lazy"
    display="block"
    width="100%"
    sx={{ aspectRatio: '16 / 10', objectFit: 'cover', objectPosition: 'top' }}
  />
);

export const CardRoot = styled(Stack)(({ theme }) => ({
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

export const BrowserFrame = styled(Box)(({ theme }) => ({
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
