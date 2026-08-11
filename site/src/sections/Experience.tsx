import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section } from '../components/Section';
import { education, roles } from '../content';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Timeline" tinted>
      <Stack
        component="ol"
        sx={{ listStyle: 'none', m: 0, p: 0, gap: { xs: 4, md: 4.5 } }}
      >
        {roles.map((role) => (
          <Box
            key={role.id}
            component="li"
            sx={{
              position: 'relative',
              pl: { xs: 2.5, md: 3.5 },
              borderLeft: '2px solid',
              borderColor: 'divider',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: -6,
                top: 6,
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: 'primary.main',
              },
            }}
          >
            <Stack spacing={1.25}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                sx={{
                  justifyContent: 'space-between',
                  alignItems: { sm: 'baseline' },
                  gap: 0.5,
                }}
              >
                <Typography variant="h4" component="h3">
                  {role.title}
                  <Typography component="span" color="text.secondary" sx={{ fontWeight: 400 }}>
                    {' · '}
                    {role.company}
                  </Typography>
                </Typography>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                  {role.period}
                </Typography>
              </Stack>

              <Stack component="ul" spacing={0.75} sx={{ m: 0, pl: 2.25, maxWidth: 820 }}>
                {role.highlights.map((highlight) => (
                  <Typography
                    key={highlight.slice(0, 40)}
                    component="li"
                    variant="body2"
                    color="text.secondary"
                  >
                    {highlight}
                  </Typography>
                ))}
              </Stack>

              <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                {role.stack.map((tech) => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
              </Stack>
            </Stack>
          </Box>
        ))}
      </Stack>

      {/* Education sits inside the timeline section rather than owning its own
          nav entry — three lines do not need a full section. */}
      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <Typography variant="overline" color="primary" sx={{ display: 'block', mb: 2 }}>
          Education
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          }}
        >
          {education.map((entry) => (
            <Paper
              key={entry.institution}
              variant="outlined"
              sx={{ p: 2.5, backgroundColor: 'background.default' }}
            >
              <Stack spacing={0.5}>
                <Typography variant="h5" component="h3">
                  {entry.credential}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {entry.institution} · {entry.period}
                </Typography>
              </Stack>
            </Paper>
          ))}
        </Box>
      </Box>
    </Section>
  );
}
