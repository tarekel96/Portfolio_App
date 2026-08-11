import Typography from '@mui/material/Typography';
import { visuallyHidden } from '@mui/utils';
import { Section } from '../components/Section';
import { profile } from '../content';

export function About() {
  return (
    <Section id="about" eyebrow="About" tinted>
      {/* The bio is the visual statement here, so there is no visible heading.
          Screen readers still need one to name the section — and the bio itself
          must stay a paragraph, not a 95-word <h2>. */}
      <Typography variant="h2" sx={visuallyHidden}>
        About
      </Typography>

      <Typography
        component="p"
        sx={{
          maxWidth: 780,
          fontSize: 'clamp(1.125rem, 1rem + 0.6vw, 1.5rem)',
          fontWeight: 450,
          lineHeight: 1.55,
          letterSpacing: '-0.01em',
        }}
      >
        {profile.bio}
      </Typography>
    </Section>
  );
}
