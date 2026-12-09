/**
 * Single entry point for all site content.
 *
 * Everything the site displays is exported from here. Components import from
 * `../content`; they never hardcode copy.
 */
export * from './types.ts';
export { profile, expertise } from './profile.ts';
export { roles, research, education } from './experience.ts';
export { caseStudies, caseStudyById } from './caseStudies.ts';

/** Used in page titles, meta descriptions, and structured data. */
export const site = {
  url: 'https://tarekelhajjaoui.io',
  title: 'Tarek El-Hajjaoui — Senior Software Engineer',
  description:
    'Senior Full-Stack Developer focused on backend engineering, distributed systems on AWS, and production AI applications.',
  /** Link-preview image. Square, so pair it with the `summary` card type. */
  image: '/assets/tarek.jpg',
} as const;

export const portfolioPage = {
  path: '/portfolio',
  title: 'Portfolio',
  description: 'Public projects in backend and full-stack development, data engineering, and applied machine learning.',
} as const;

/** Home page section anchors, used by the nav and the scroll spy. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;
