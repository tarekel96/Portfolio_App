import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Section } from '../components/Section';
import { profile } from '../content';

export function About() {
  return (
    <Section id="about" title="About" tinted>
      <Stack spacing={2} sx={{ maxWidth: 780 }}>
        {profile.bio.map((paragraph) => (
          <Typography
            key={paragraph}
            component="p"
            sx={{ fontSize: 'clamp(1.125rem, 1rem + 0.6vw, 1.5rem)', lineHeight: 1.55 }}
          >
            {paragraph}
          </Typography>
        ))}
      </Stack>
    </Section>
  );
}
