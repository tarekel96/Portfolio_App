import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Section } from '../components/Section';
import { caseStudyById, roles } from '../content';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Career timeline"
      intro="Six years across backend platforms, cloud architecture, data engineering, and full-stack delivery."
      tinted
    >
      <Stack
        component="ol"
        sx={{ listStyle: 'none', m: 0, p: 0, gap: { xs: 5, md: 6 } }}
      >
        {roles.map((role) => (
          <Box
            key={role.id}
            component="li"
            sx={{
              position: 'relative',
              pl: { xs: 3, md: 4 },
              // Timeline rail plus node.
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
            <Stack spacing={2}>
              <Stack spacing={0.5}>
                <Typography variant="overline" color="text.secondary">
                  {role.period}
                </Typography>
                <Typography variant="h3" component="h3">
                  {role.title}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 550 }}>
                  {role.company}
                  <Typography component="span" color="text.secondary" sx={{ fontWeight: 400 }}>
                    {' · '}
                    {role.location}
                  </Typography>
                </Typography>
              </Stack>

              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
                {role.summary}
              </Typography>

              <Stack component="ul" spacing={1} sx={{ m: 0, pl: 2.5, maxWidth: 820 }}>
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

              {role.caseStudyIds && role.caseStudyIds.length > 0 && (
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ flexWrap: 'wrap', gap: 0.5, alignItems: 'baseline' }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Case studies:
                  </Typography>
                  {role.caseStudyIds.map((id, index) => {
                    const study = caseStudyById(id);
                    if (!study) return null;
                    return (
                      <Typography key={id} variant="body2" component="span">
                        <Link component={RouterLink} to={`/work/${study.id}`}>
                          {study.title}
                        </Link>
                        {index < role.caseStudyIds!.length - 1 && (
                          <Box component="span" sx={{ color: 'text.secondary' }}>
                            ,
                          </Box>
                        )}
                      </Typography>
                    );
                  })}
                </Stack>
              )}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Section>
  );
}
