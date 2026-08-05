import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import { Section } from '../components/Section';
import { education } from '../content';

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Business, software engineering, and data science"
      intro="The combination is part of how I work: I can talk to stakeholders, design the system, and understand the data and ML workflows underneath it."
      tinted
    >
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        }}
      >
        {education.map((entry) => (
          <Paper
            key={entry.institution}
            variant="outlined"
            sx={{ p: 3, height: '100%', backgroundColor: 'background.default' }}
          >
            <Stack spacing={1.25}>
              <SchoolOutlinedIcon sx={{ color: 'primary.main', fontSize: 24 }} />
              <Typography variant="h4" component="h3">
                {entry.credential}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 550 }}>
                {entry.institution}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {entry.period}
              </Typography>
              {entry.note && (
                <Typography variant="body2" color="text.secondary">
                  {entry.note}
                </Typography>
              )}
            </Stack>
          </Paper>
        ))}
      </Box>
    </Section>
  );
}
