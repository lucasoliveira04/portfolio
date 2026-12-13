import type { IconName } from '../components/icon/icons';

export const INTERESTS: { label: string; icon: IconName; hover: boolean }[] = [
  { label: 'API Design', icon: 'plug', hover: false },
  { label: 'System Design', icon: 'microchip', hover: false },
  { label: 'LeetCode & Code Challenges', icon: 'code', hover: false },
  { label: 'DevOps', icon: 'docker', hover: false },
  { label: 'Databases', icon: 'database', hover: false },
  { label: 'Clean Code', icon: 'book', hover: false },
  { label: 'SOLID', icon: 'layer-group', hover: false },
  { label: 'Design Patterns', icon: 'shapes', hover: false },
  { label: 'Open Source', icon: 'code-branch', hover: false },
];

export const SKILLS = [
  { nameKey: 'ABOUT.SKILLS.0.name', pct: 90 },
  { nameKey: 'ABOUT.SKILLS.1.name', pct: 85 },
  { nameKey: 'ABOUT.SKILLS.2.name', pct: 70 },
  { nameKey: 'ABOUT.SKILLS.3.name', pct: 65 },
  { nameKey: 'ABOUT.SKILLS.4.name', pct: 60 },
];

export const TIMELINE = [
  {
    yearKey: 'ABOUT.TIMELINE.0.year',
    titleKey: 'ABOUT.TIMELINE.0.title',
    descKey: 'ABOUT.TIMELINE.0.description',
  },
  {
    yearKey: 'ABOUT.TIMELINE.1.year',
    titleKey: 'ABOUT.TIMELINE.1.title',
    descKey: 'ABOUT.TIMELINE.1.description',
  },
  {
    yearKey: 'ABOUT.TIMELINE.2.year',
    titleKey: 'ABOUT.TIMELINE.2.title',
    descKey: 'ABOUT.TIMELINE.2.description',
  },
  {
    yearKey: 'ABOUT.TIMELINE.3.year',
    titleKey: 'ABOUT.TIMELINE.3.title',
    descKey: 'ABOUT.TIMELINE.3.description',
  },
  {
    yearKey: 'ABOUT.TIMELINE.4.year',
    titleKey: 'ABOUT.TIMELINE.4.title',
    descKey: 'ABOUT.TIMELINE.4.description',
  },
  {
    yearKey: 'ABOUT.TIMELINE.5.year',
    titleKey: 'ABOUT.TIMELINE.5.title',
    descKey: 'ABOUT.TIMELINE.5.description',
  },
];

// Início da carreira (primeiro estágio, mai/2025). A experiência exibida é calculada a partir daqui.
export const CAREER_START = new Date(2025, 4, 1);
