import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section } from '../components/Section';
import { capabilities, profile } from '../content';
import { capabilityIcons } from '../components/icons';

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Backend depth, full-stack range"
      tinted
    >
      <Stack spacing={{ xs: 5, md: 7 }}>
        <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
          {profile.bio.map((paragraph) => (
            <Typography key={paragraph.slice(0, 32)} variant="body1" color="text.secondary">
              {paragraph}
            </Typography>
          ))}
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            },
          }}
        >
          {capabilities.map((capability) => {
            const Icon = capabilityIcons[capability.icon];
            return (
              <Paper
                key={capability.title}
                variant="outlined"
                sx={{
                  p: 3,
                  height: '100%',
                  backgroundColor: 'background.default',
                  transition: 'border-color 160ms ease',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <Stack spacing={1.5}>
                  <Icon sx={{ color: 'primary.main', fontSize: 26 }} />
                  <Typography variant="h4" component="h3">
                    {capability.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {capability.description}
                  </Typography>
                </Stack>
              </Paper>
            );
          })}
        </Box>
      </Stack>
    </Section>
  );
}
