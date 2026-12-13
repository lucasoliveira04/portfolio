import { SOCIAL_LINKS } from './social.constants';

// Dados fixos dos projetos (links, datas, stack).
// Os textos ficam nos arquivos de tradução, em PROJECTS.ITEMS.<KEY>.
// Para adicionar um projeto: inclua um item aqui e os textos em src/i18n/*.json.

/** Tipo do link: define o ícone e o texto (PROJECTS.LINKS.<TYPE>). */
export type ProjectLinkType = 'SITE' | 'GAME' | 'VIDEO';

export interface ProjectLink {
  type: ProjectLinkType;
  url: string;
}

export interface ProjectVersion {
  /** Rótulo exibido, ex.: "v2". */
  label: string;
  /** Tag do Git correspondente, usada para o link do código. */
  tag?: string;
  /** Período em que a versão ficou no ar. */
  period: string;
  stack: readonly string[];
  /** Site da versão, quando ela continua publicada. */
  url?: string;
  /** Versão que está no ar hoje. */
  current?: boolean;
  /** Chave da descrição em PROJECTS.ITEMS.<KEY>.VERSIONS. */
  key: string;
}

export interface Project {
  /** Chave dos textos em PROJECTS.ITEMS. */
  key: string;
  /** Período do projeto, exibido no card. */
  period: string;
  /** Repositório público; sem ele, o modal não mostra links de código. */
  repo?: string;
  /** Links além do repositório; o primeiro aparece em destaque. */
  links: readonly ProjectLink[];
  stack: readonly string[];
  /** Mostra PROJECTS.ITEMS.<KEY>.ROLE (meu papel no projeto). */
  hasRole?: boolean;
  /** Ainda não publicado: mostra o selo "Em construção". */
  inProgress?: boolean;
  versions: readonly ProjectVersion[];
}

const PORTFOLIO_REPO = `${SOCIAL_LINKS.github}/portfolio`;

export const PROJECTS: readonly Project[] = [
  {
    key: 'PORTFOLIO',
    period: '2024 — 2026',
    repo: PORTFOLIO_REPO,
    links: [{ type: 'SITE', url: 'https://lucasoc.com' }],
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    versions: [
      {
        label: 'v2',
        tag: 'v2.1.0',
        period: '2026',
        stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Resend'],
        url: 'https://lucasoc.com',
        current: true,
        key: 'V2',
      },
      {
        label: 'v1.2',
        tag: 'v1.2.0',
        period: '2025 — 2026',
        stack: ['React 19', 'Vite', 'Tailwind CSS', 'i18n'],
        url: 'https://v1-2.lucasoc.com',
        key: 'V1_2',
      },
      {
        label: 'v1.1',
        tag: 'v1.1.0',
        period: '2025',
        stack: ['React 19', 'Vite', 'Tailwind CSS', 'Motion'],
        url: 'https://v1-1.lucasoc.com',
        key: 'V1_1',
      },
      {
        label: 'v1.0',
        tag: 'v1.0.0',
        period: '2024',
        stack: ['React 18', 'Vite', 'CSS'],
        url: 'https://v1-0.lucasoc.com',
        key: 'V1_0',
      },
    ],
  },
  {
    key: 'JUST',
    period: '2026',
    links: [],
    stack: ['Java 21', 'Spring Boot', 'OAuth2', 'Angular', 'Tailwind CSS'],
    inProgress: true,
    versions: [
      {
        label: 'Beta',
        period: '2026',
        stack: ['Java 21', 'Spring Boot', 'OAuth2', 'Angular'],
        current: true,
        key: 'BETA',
      },
    ],
  },
  {
    key: 'NOSSO_MAR',
    period: '2024',
    repo: 'https://github.com/CC-SI/NossoMarTheOriginalGame',
    links: [
      { type: 'GAME', url: 'https://mtgroup.itch.io/nosso-mar-salve-os-patinhos' },
      { type: 'VIDEO', url: 'https://www.youtube.com/watch?v=fDyu3GRaqsY' },
    ],
    stack: ['Unity 2D', 'C#', 'Pixel Art'],
    hasRole: true,
    versions: [
      {
        label: 'v1.0',
        tag: 'v1.0.0',
        period: '2024',
        stack: ['Unity 2D', 'C#', 'Android'],
        current: true,
        key: 'V1_0',
      },
    ],
  },
];

/** Link para o código de uma versão no GitHub, quando o código é público. */
export function versionSourceUrl(project: Project, version: ProjectVersion): string | null {
  return project.repo && version.tag ? `${project.repo}/tree/${version.tag}` : null;
}
