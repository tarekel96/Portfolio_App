import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section } from '../components/Section';
import { education, research, roles } from '../content';

export function Experience() {
  return (
    <Section id="experience" title="Professional experience" tinted>
      <Stack
        component="ol"
        role="list"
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
              '&:first-of-type': {
                p: { xs: 2.5, md: 3.5 },
                border: '1px solid',
                borderLeftWidth: 2,
                borderColor: 'divider',
                borderLeftColor: 'primary.main',
                borderRadius: 2,
                backgroundColor: 'background.paper',
              },
              '&:first-of-type::before': { display: 'none' },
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
                </Typography>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ flexShrink: 0 }}
                >
                  {role.period}
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                <Box component="span" sx={{ fontWeight: 600 }}>{role.company}</Box> · {role.location}
              </Typography>

              <Stack component="ul" spacing={0.75} sx={{ m: 0, pl: 2.25, maxWidth: 820 }}>
                {role.highlights.map((highlight) => (
                  <Typography
                    key={highlight}
                    component="li"
                    variant="body2"
                    color="text.secondary"
                  >
                    {highlight}
                  </Typography>
                ))}
              </Stack>

              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                {role.stack.map((tech) => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
              </Stack>
            </Stack>
          </Box>
        ))}
      </Stack>

      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <Typography variant="h3" sx={{ mb: 2 }}>
          Research
        </Typography>
        <Paper variant="outlined" sx={{ p: 2.5, backgroundColor: 'background.default' }}>
          <Stack spacing={1} sx={{ maxWidth: 820 }}>
            <Typography variant="h5" component="h4">{research.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {research.institution} · {research.period}
            </Typography>
            <Typography variant="body2" color="text.secondary">{research.description}</Typography>
            <Link component={RouterLink} to={research.caseStudyPath} sx={{ alignSelf: 'flex-start' }}>
              Read the research case study
            </Link>
          </Stack>
        </Paper>
      </Box>

      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <Typography variant="h3" sx={{ mb: 2 }}>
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
                <Typography variant="h5" component="h4">
                  {entry.credential}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {entry.institution} · {entry.period}
                </Typography>
                {entry.honors?.length ? (
                  <Box component="ul" sx={{ my: 0, pl: 2.25, color: 'text.secondary' }}>
                    {entry.honors.map((honor) => (
                      <Typography key={honor} variant="body2" component="li">{honor}</Typography>
                    ))}
                  </Box>
                ) : null}
              </Stack>
            </Paper>
          ))}
        </Box>
      </Box>
    </Section>
  );
}
