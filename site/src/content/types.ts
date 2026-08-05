/**
 * Content model for the site.
 *
 * Every piece of copy on the site is data that conforms to one of these types.
 * To change what the site says, edit the files in `src/content/` — no component
 * changes required.
 */

export interface SocialLink {
  label: string;
  href: string;
  /** Icon key resolved in `components/SocialIcon.tsx`. */
  icon: 'github' | 'linkedin' | 'email' | 'resume';
}

export interface Profile {
  name: string;
  /** Current job title, as it should appear publicly. */
  title: string;
  location: string;
  email: string;
  /** One-line positioning statement. Shown as the hero headline. */
  headline: string;
  /** Supporting sentence under the headline. */
  subheadline: string;
  /** Longer-form bio paragraphs for the About section. */
  bio: string[];
  links: SocialLink[];
  /** Path to the resume PDF in `public/`, or null to hide resume actions. */
  resumeUrl: string | null;
  /** Path to the profile photo in `public/`, or null to hide the portrait. */
  photoUrl: string | null;
}

export interface Capability {
  /** Icon key resolved in `components/CapabilityIcon.tsx`. */
  icon: 'cloud' | 'backend' | 'ai' | 'data' | 'frontend' | 'leadership';
  title: string;
  description: string;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  location: string;
  /** Display string, e.g. "March 2024 — Present". */
  period: string;
  /** ISO-ish sort key, most recent first. Used only for ordering. */
  startedOn: string;
  /** One-sentence framing of the role. */
  summary: string;
  /** Bullet points. Keep each to one idea. */
  highlights: string[];
  /** Technologies used in this role, shown as compact chips. */
  stack: string[];
  /** Case study ids (from `caseStudies.ts`) produced during this role. */
  caseStudyIds?: string[];
}

export interface CaseStudySection {
  heading: string;
  /** Paragraphs of prose. */
  body?: string[];
  /** Bulleted points. Rendered after `body` when both are present. */
  points?: string[];
}

export interface CaseStudy {
  /** URL slug: /work/{id} */
  id: string;
  title: string;
  /** Short label shown on the card, e.g. "AI & Document Intelligence". */
  category: string;
  /** Where the work happened, e.g. "Pacific Life" or "Personal project". */
  context: string;
  period: string;
  /** One-to-two sentence summary used on the card and as the page lede. */
  summary: string;
  /** Tech chips shown on the card. Keep to ~6 for visual balance. */
  stack: string[];
  /** Structured narrative: Problem, Role, Constraints, Approach, etc. */
  sections: CaseStudySection[];
  /** Public repo/demo link. Only set when public code genuinely exists. */
  link?: { label: string; href: string };
  /** Set true for professional work with no public code, to render a note. */
  confidential?: boolean;
}

export interface SkillGroup {
  name: string;
  /** Shown first, always expanded. */
  primary: string[];
  /** Shown behind a "show more" toggle. */
  supporting?: string[];
}

export interface Education {
  institution: string;
  credential: string;
  period: string;
  note?: string;
}
