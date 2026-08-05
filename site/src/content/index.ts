/**
 * Single entry point for all site content.
 *
 * Everything the site displays is exported from here. Components import from
 * `@/content`; they never hardcode copy.
 */
export * from './types.ts';
export { profile, capabilities } from './profile.ts';
export { roles } from './experience.ts';
export { caseStudies, caseStudyById } from './caseStudies.ts';
export { skillGroups, education } from './skills.ts';

/** Used in page titles, meta descriptions, and structured data. */
export const site = {
  url: 'https://tarekelhajjaoui.io',
  title: 'Tarek El-Hajjaoui — Senior Full-Stack Software Engineer',
  description:
    'Senior full-stack software engineer building cloud-native platforms, AI-powered workflows, and reliable data systems on AWS.',
  /** Link-preview image. Square, so pair it with the `summary` card type. */
  image: '/assets/tarek.jpg',
} as const;

/** Home page section anchors, used by the nav and the scroll spy. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
