import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section } from '../components/Section';
import { expertise } from '../content';
import { expertiseIcons } from '../components/icons';

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Expertise" title="Areas of focus">
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        }}
      >
        {expertise.map((area) => {
          const Icon = expertiseIcons[area.icon];
          return (
            <Paper
              key={area.title}
              variant="outlined"
              sx={{
                p: { xs: 3, md: 3.5 },
                height: '100%',
                transition: 'border-color 160ms ease',
                '&:hover': { borderColor: 'primary.main' },
              }}
            >
              <Stack spacing={1.75} sx={{ height: '100%' }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Icon sx={{ color: 'primary.main', fontSize: 22 }} />
                  <Typography variant="h4" component="h3">
                    {area.title}
                  </Typography>
                </Stack>

                <Typography variant="body2" color="text.secondary">
                  {area.description}
                </Typography>

                <Box sx={{ flexGrow: 1 }} />

                <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                  {area.technologies.map((tech) => (
                    <Chip key={tech} label={tech} size="small" variant="outlined" />
                  ))}
                </Stack>
              </Stack>
            </Paper>
          );
        })}
      </Box>
    </Section>
  );
}
