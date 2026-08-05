import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Section } from '../components/Section';
import { caseStudies } from '../content';

export function SelectedWork() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Case studies"
      intro="Five projects that best represent how I work. Professional case studies are described at a level that respects employer confidentiality; public links appear where public code exists."
    >
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        }}
      >
        {caseStudies.map((study, index) => (
          <Paper
            key={study.id}
            variant="outlined"
            sx={{
              // The first card spans both columns — it is the strongest work.
              gridColumn: { md: index === 0 ? 'span 2' : 'span 1' },
              p: { xs: 3, md: 4 },
              height: '100%',
              position: 'relative',
              transition: 'border-color 160ms ease, transform 160ms ease',
              '&:hover': { borderColor: 'primary.main' },
              '&:hover .case-arrow': { transform: 'translateX(3px)' },
              '&:focus-within': { borderColor: 'primary.main' },
            }}
          >
            <Stack spacing={2} sx={{ height: '100%' }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: 'baseline', flexWrap: 'wrap' }}
              >
                <Typography variant="overline" color="primary">
                  {study.category}
                </Typography>
                <Typography variant="overline" color="text.secondary">
                  {study.context} · {study.period}
                </Typography>
              </Stack>

              <Typography variant="h3" component="h3">
                {/* The whole card is clickable via this stretched link, which
                    keeps a single focusable target for keyboard users. */}
                <Box
                  component={RouterLink}
                  to={`/work/${study.id}`}
                  sx={{
                    color: 'inherit',
                    textDecoration: 'none',
                    '&::after': { content: '""', position: 'absolute', inset: 0 },
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {study.title}
                </Box>
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ maxWidth: index === 0 ? 760 : 'none' }}
              >
                {study.summary}
              </Typography>

              <Box sx={{ flexGrow: 1 }} />

              <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                {study.stack.slice(0, 6).map((tech) => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
              </Stack>

              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', pt: 0.5 }}>
                <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                  Read case study
                </Typography>
                <ArrowForwardIcon
                  className="case-arrow"
                  sx={{
                    fontSize: 16,
                    color: 'primary.main',
                    transition: 'transform 160ms ease',
                  }}
                />
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Box>
    </Section>
  );
}
