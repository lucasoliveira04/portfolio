import { SOCIAL_LINKS } from './social.constants';

// Currículos servidos pelo próprio site (arquivos em public/resume/).
// Para atualizar: substitua os PDFs mantendo os nomes e abra um PR.
export const RESUME_URLS: Record<string, string> = {
  en: '/resume/Curriculum.pdf',
  pt: '/resume/Curriculo.pdf',
};
export const PROFILE = {
  imgPerfil: 'img/eu/eu_pessoa_real.webp',
  resumeUrl: 'https://example.com/resume',
} as const;

export const SOCIAL_ITEMS = [
  {
    label: 'LinkedIn',
    href: SOCIAL_LINKS.linkedin,
    icon: 'linkedin',
    ariaLabel: 'LinkedIn',
  },
  {
    label: 'GitHub',
    href: SOCIAL_LINKS.github,
    icon: 'github',
    ariaLabel: 'GitHub',
  },
  {
    label: 'Email',
    href: `mailto:${SOCIAL_LINKS.email}`,
    icon: 'envelope',
    ariaLabel: 'Email',
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${SOCIAL_LINKS.whatsapp}`,
    icon: 'whatsapp',
    ariaLabel: 'WhatsApp',
  },
] as const;

export const STACK_ITEMS = [
  { name: 'Java', icon: 'java', color: '#007396' },
  { name: 'Spring Boot', icon: 'spring', color: '#99d98c' },
  { name: 'Kotlin', icon: 'kotlin', color: '#0095D5' },
  { name: 'Angular', icon: 'angular', color: '#DD0031' },
  // { name: 'JavaScript', icon: 'javascript', color: '#F0DB4F' },
  // { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
  //{ name: 'Docker', icon: 'docker', color: '#2496ED' },
] as const;
