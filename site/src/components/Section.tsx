import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useId, type ReactNode } from 'react';

interface SectionProps {
  id?: string;
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  title?: string;
  /** Optional sentence under the heading. */
  intro?: string;
  /** Tints the section background to break up the page rhythm. */
  tinted?: boolean;
  children: ReactNode;
}

/**
 * Standard page section: consistent vertical rhythm, optional heading block,
 * optional tinted background. Every home-page section uses this so spacing
 * stays uniform without per-section tweaking.
 */
export function Section({ id, eyebrow, title, intro, tinted, children }: SectionProps) {
  const headingId = useId();

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={title ? headingId : undefined}
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: tinted ? 'var(--surface)' : 'transparent',
        borderBlock: tinted ? '1px solid' : 'none',
        borderColor: 'divider',
      }}
    >
      <Container>
        {(eyebrow || title || intro) && (
          <Stack spacing={1.5} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 720 }}>
            {eyebrow && (
              <Typography variant="overline" color="primary">
                {eyebrow}
              </Typography>
            )}
            {title && <Typography id={headingId} variant="h2" component="h2">{title}</Typography>}
            {intro && (
              <Typography variant="subtitle1" color="text.secondary">
                {intro}
              </Typography>
            )}
          </Stack>
        )}
        {children}
      </Container>
    </Box>
  );
}
