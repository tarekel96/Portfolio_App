/**
 * Content model for the site.
 *
 * Every piece of copy on the site is data that conforms to one of these types.
 * To change what the site says, edit the files in `src/content/` — no component
 * changes required.
 *
 * The types are deliberately tight. Case studies expose three short fields
 * rather than a free-form section list, and roles cap their highlights, because
 * the previous open-ended shape is what let the copy sprawl. Keep it scannable.
 */

export interface SocialLink {
  label: string;
  href: string;
  /** Icon key resolved in `components/icons.tsx`. */
  icon: 'github' | 'linkedin' | 'email' | 'resume';
}

export interface Profile {
  name: string;
  /** Official job title, used in the experience timeline. */
  title: string;
  location: string;
  email: string;
  /** The H1. A role, not a sentence. */
  headline: string;
  /** One sentence under the headline. Keep it to one. */
  subheadline: string;
  /** About section. Target 75–100 words total. */
  bio: string;
  links: SocialLink[];
  /** Path to a resume PDF in `public/`, or null to hide all resume links. */
  resumeUrl: string | null;
  /** Path to the profile photo in `public/`, or null to hide the portrait. */
  photoUrl: string | null;
}

export interface ExpertiseArea {
  /** Icon key resolved in `components/icons.tsx`. */
  icon: 'fullstack' | 'cloud' | 'data' | 'ai';
  title: string;
  /** One sentence. */
  description: string;
  /** Representative, not exhaustive. Aim for 6–7. */
  technologies: string[];
}

export interface Role {
  id: string;
  company: string;
  title: string;
  location: string;
  /** Display string, e.g. "March 2024 — Present". */
  period: string;
  /** Two highlights for recent roles, one for older ones. Never more. */
  highlights: string[];
  /** Compact tag set, not a full inventory. */
  stack: string[];
  /** Case study ids (from `caseStudies.ts`) produced during this role. */
  caseStudyIds?: string[];
}

export interface CaseStudy {
  /** URL slug: /work/{id} */
  id: string;
  title: string;
  /** Short label on the card, e.g. "AI & Platform Engineering". */
  category: string;
  /** Where the work happened, e.g. "Pacific Life". */
  context: string;
  period: string;
  /** Card copy. Two or three short sentences — enforced by review, not types. */
  summary: string;
  /** The problem or user need. One or two sentences. */
  problem: string;
  /** What I designed or owned. One or two sentences. */
  owned: string;
  /** The outcome or value. One or two sentences. */
  outcome: string;
  /** Compact tag set. Keep to ~5 for visual balance. */
  stack: string[];
  /** Public repo/demo link. Only set when public code genuinely exists. */
  link?: { label: string; href: string };
  /** Professional work with no public code; renders a confidentiality note. */
  confidential?: boolean;
}

export interface Education {
  institution: string;
  credential: string;
  period: string;
}
