import GitHubIcon from '@mui/icons-material/GitHub';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LaunchIcon from '@mui/icons-material/Launch';

import projects from '../../assets/project-data.json';
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Link,
  Typography,
} from '@mui/material';
import DynamicGrid from '../../components/DynamicGrid';

type ProjectData = (typeof projects)[0];

const projectImages = import.meta.glob<string>(
  '../../assets/projects/*.{webp,svg}',
  { eager: true, import: 'default' },
);
const imageFor = (file: string) =>
  file ? projectImages[`../../assets/projects/${file}`] : undefined;

enum LinkType {
  EXTERNAL = 'external',
  GITHUB = 'github',
  YOUTUBE = 'youtube',
}

const linkToIcon: Record<LinkType, React.ReactNode> = {
  [LinkType.EXTERNAL]: <LaunchIcon />,
  [LinkType.GITHUB]: <GitHubIcon />,
  [LinkType.YOUTUBE]: <YouTubeIcon />,
};

interface ArchiveItemProps {
  projectData: ProjectData;
}

const ArchiveItem: React.FC<ArchiveItemProps> = ({ projectData }) => {
  const { title, desc, date, image, links } = projectData;
  const imageSrc = imageFor(image);

  return (
    <Card sx={{ flex: 1, minWidth: 300 }}>
      {imageSrc && (
        <CardMedia
          component="img"
          image={imageSrc}
          alt={`${title} screenshot`}
          loading="lazy"
          sx={{
            aspectRatio: '3 / 2',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />
      )}
      <CardHeader title={<Typography>{title}</Typography>} subheader={date} />
      <CardContent>
        <Typography>{desc}</Typography>
      </CardContent>
      <CardActions disableSpacing>
        {links.map((linkData, i) => (
          <Link href={linkData[1]} key={`${title}-link-${i}`}>
            <IconButton>{linkToIcon[linkData[0] as LinkType]}</IconButton>
          </Link>
        ))}
      </CardActions>
    </Card>
  );
};

const Archives = () => {
  return (
    <main>
      <h1>Archives</h1>
      <DynamicGrid spacing={2} elementWidth={300}>
        {projects.map((projectData, i) => (
          <ArchiveItem projectData={projectData} key={i} />
        ))}
      </DynamicGrid>
    </main>
  );
};

export default Archives;
