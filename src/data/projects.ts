import { LinkType } from '../utils/links';
import plotArmorWikiImage from '../assets/projects/plot-armor-wiki.webp';
import fareShareImage from '../assets/projects/fareshare.webp';
import infraredQrImage from '../assets/projects/infrared-qr-display.webp';
import mitConversationalAiImage from '../assets/projects/mit-conversational-ai.webp';
import projectVeritasImage from '../assets/projects/project-veritas.webp';
import citadelImage from '../assets/projects/citadel.svg';
import tutorIntelligenceImage from '../assets/projects/tutor-intelligence.webp';
import conservationXLabsImage from '../assets/projects/conservation-x-labs.webp';
import minecraftBeepsImage from '../assets/projects/minecraft-beeps-in-pain.webp';

export interface ProjectLink {
  type: LinkType;
  href: string;
}

export interface Project {
  title: string;
  /** Short category line, e.g. "Full-Stack · Web App" */
  label: string;
  description: string;
  image?: string;
  tags: string[];
  links: ProjectLink[];
  /** Display date, e.g. "Fall 2021" */
  date: string;
  /** Sort key: the most recent year the project was active */
  year: number;
  /** Featured projects appear on the home page */
  featured: boolean;
}

/** Single source of truth for every portfolio project. */
export const projects: Project[] = [
  {
    featured: true,
    title: 'PlotArmor Wiki',
    label: 'Full-Stack · Web App',
    description:
      'PlotArmor is a spoiler-safe wiki for books and TV series. Readers set the chapter they have reached, and every page, search result, and link shows the story only up to that point. I built it end-to-end, including chapter-versioned page content, inline citations, and an admin toolkit.',
    image: plotArmorWikiImage,
    date: '2026',
    year: 2026,
    tags: ['TypeScript', 'Next.js', 'PostgreSQL'],
    links: [
      { type: LinkType.WEBSITE, href: 'https://plot-armor-wiki.vercel.app' },
      {
        type: LinkType.GITHUB,
        href: 'https://github.com/tomiyee/plot-armor-wiki',
      },
    ],
  },
  {
    featured: true,
    title: 'FareShare',
    label: 'Full-Stack · Mobile App',
    description:
      'FareShare splits shared expenses between friends. Groups keep trips, flats, and dinners separate, expenses support custom splits, and balances are tracked per currency so settling up takes seconds. It pairs a Rust API with an Expo / React Native app and a React landing page.',
    image: fareShareImage,
    date: '2026',
    year: 2026,
    tags: ['Rust', 'Axum', 'PostgreSQL', 'React Native'],
    links: [
      { type: LinkType.WEBSITE, href: 'https://fareshare.theng.dev' },
      { type: LinkType.GITHUB, href: 'https://github.com/tomiyee/FareShare' },
    ],
  },
  {
    featured: false,
    title: 'Citadel',
    label: 'Experience · Research Platforms',
    description:
      'Frontend Software Engineer, Research Platforms. Built Research Home, a unified interface consolidating nine standalone apps (+17% overall usage), a Markdown notes editor accessible to AI agents, a guidance analysis app with AI summaries, and an offline-capable React Native app.',
    image: citadelImage,
    date: 'Sep 2024 – Present',
    year: 2026,
    tags: ['React', 'React Native', 'TypeScript', 'AI Tooling'],
    links: [],
  },
  {
    featured: false,
    title: 'Tutor Intelligence',
    label: 'Experience · Robotics UI',
    description:
      'Lead UI Engineer. Led the design of internal and customer-facing robot interfaces through user testing and weekly design reviews, and led the deployment of the first product release at a manufacturing facility.',
    image: tutorIntelligenceImage,
    date: 'May 2022 – Sep 2024',
    year: 2024,
    tags: ['UX Design', 'Robotics', 'Computer Vision'],
    links: [],
  },
  {
    featured: false,
    title: 'Conservation X Labs',
    label: 'Experience · Internship',
    description:
      'Frontend Software Engineer Intern. Developed user interfaces for training and using computer vision models that track populations of endangered species.',
    image: conservationXLabsImage,
    date: 'Jan 2022',
    year: 2022,
    tags: ['Frontend', 'Computer Vision', 'ML Tooling'],
    links: [],
  },
  {
    featured: false,
    title: 'Dynamic Infrared QR Display',
    label: 'Hardware · Embedded',
    description:
      'A compact, dynamic infrared LED array display integrated with sensors to display information while minimizing impact on aesthetic and form factor.',
    image: infraredQrImage,
    date: 'Fall 2021',
    year: 2021,
    tags: ['Electrical Engineering', 'Computer Vision', 'Sensor'],
    links: [{ type: LinkType.YOUTUBE, href: 'https://youtu.be/ckIjf2aLymU' }],
  },
  {
    featured: false,
    title: 'MIT App Inventor',
    label: 'Research · Visual Programming',
    description:
      'Engineering Researcher. Designed and engineered a visual programming interface for building apps on conversational agents like Amazon Alexa and Google Home, and led workshops for 20+ high school students on conversational AI.',
    image: mitConversationalAiImage,
    date: 'Sep 2018 – Dec 2021',
    year: 2021,
    tags: [
      'Visual Programming',
      'Amazon Alexa',
      'Workshops',
      'GWT',
      'AWS',
      'Node.js',
    ],
    links: [{ type: LinkType.YOUTUBE, href: 'https://youtu.be/_D8v3H71074' }],
  },
  {
    featured: false,
    title: 'Project Veritas',
    label: 'Full-Stack · Web App',
    description:
      'A web application for public accountability of police brutality. Users submit reports and provide details on a map UI.',
    image: projectVeritasImage,
    date: 'Fall 2021',
    year: 2021,
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'RESTful API', 'Vuetify'],
    links: [{ type: LinkType.YOUTUBE, href: 'https://youtu.be/-L5ccHFRU3s' }],
  },
  {
    featured: false,
    title: 'Tetris AI Interface',
    label: 'Machine Learning',
    description:
      'A platform for testing and comparing the performance between different Tetris AI.',
    date: 'Summer 2021',
    year: 2021,
    tags: ['Python3', 'Tensorflow'],
    links: [
      {
        type: LinkType.GITHUB,
        href: 'https://github.com/tomiyee/tetris-python',
      },
    ],
  },
  {
    featured: false,
    title: 'Composer Similarity Ranker',
    label: 'Data Science',
    description:
      "A computational music theory project. Compares the chord progression in a song to the patterns of a known composer. A larger number is given if the song closely matches the composer's music style.",
    date: 'Spring 2020',
    year: 2020,
    tags: ['Python', 'Computational Music Theory', 'Data Science'],
    links: [
      {
        type: LinkType.GITHUB,
        href: 'https://github.com/tomiyee/music21-conventional-progressions',
      },
    ],
  },
  {
    featured: false,
    title: 'Minecraft Beeps in Pain',
    label: 'Hardware · Integration',
    description:
      'An integration between a Minecraft Server and ESP32 - Speaker device that alerts the user whenever their character is taking damage.',
    image: minecraftBeepsImage,
    date: 'Summer 2020',
    year: 2020,
    tags: ['Java', 'Node.js', 'Minecraft', 'Raspberry Pi', 'ESP32'],
    links: [{ type: LinkType.YOUTUBE, href: 'https://youtu.be/gWROjQkrfDo' }],
  },
  {
    featured: false,
    title: 'Author AI',
    label: 'Machine Learning',
    description:
      'A text-generation AI hosted on a web server, which generates text in the style of different authors or book series like Dr. Seuss or Harry Potter.',
    date: 'Fall 2018',
    year: 2018,
    tags: ['Python3', 'Tensorflow', 'NLP', 'AI'],
    links: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** All projects, newest first (stable for ties). */
export const projectsByNewest = [...projects].sort((a, b) => b.year - a.year);
