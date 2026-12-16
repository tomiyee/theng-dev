import GitHubIcon from '@mui/icons-material/GitHub';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LaunchIcon from '@mui/icons-material/Launch';
import LanguageIcon from '@mui/icons-material/Language';

export enum LinkType {
  EXTERNAL = 'external',
  WEBSITE = 'website',
  GITHUB = 'github',
  YOUTUBE = 'youtube',
}

export const linkToIcon: Record<LinkType, React.ReactNode> = {
  [LinkType.EXTERNAL]: <LaunchIcon />,
  [LinkType.WEBSITE]: <LanguageIcon />,
  [LinkType.GITHUB]: <GitHubIcon />,
  [LinkType.YOUTUBE]: <YouTubeIcon />,
};

const defaultLinkLabel: Record<LinkType, string> = {
  [LinkType.EXTERNAL]: 'Open link',
  [LinkType.WEBSITE]: 'Visit site',
  [LinkType.GITHUB]: 'View code',
  [LinkType.YOUTUBE]: 'Watch video',
};

/** Human-readable label for a link, used for button text and aria-labels. */
export const linkLabel = (type: LinkType): string => defaultLinkLabel[type];
