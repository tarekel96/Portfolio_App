import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LaunchIcon from '@mui/icons-material/Launch';
import { Seo } from '../components/Seo';
import { caseStudies, caseStudyById } from '../content';

export default function CaseStudyPage() {
  const { id } = useParams<{ id: string }>();
  const study = id ? caseStudyById(id) : undefined;

  if (!study) return <Navigate to="/404" replace />;

  const index = caseStudies.findIndex((s) => s.id === study.id);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const body = [
    { heading: 'Problem', text: study.problem },
    { heading: 'What I owned', text: study.owned },
    { heading: 'Outcome', text: study.outcome },
  ];

  return (
    <>
      <Seo title={study.title} description={study.summary} path={`/work/${study.id}`} />

      {/* Narrower than the site container — prose reads better at ~75 characters. */}
      <Container maxWidth={false} sx={{ py: { xs: 5, md: 8 }, maxWidth: 820 }}>
        <Button
          component={RouterLink}
          to="/#work"
          startIcon={<ArrowBackIcon />}
          sx={{ ml: -1.5, mb: 4, color: 'text.secondary' }}
        >
          All work
        </Button>

        <Stack component="header" spacing={2} sx={{ mb: 5 }}>
          <Typography variant="overline" color="primary">
            {study.category}
            <Box component="span" sx={{ color: 'text.secondary' }}>
              {' · '}
              {study.context} · {study.period}
            </Box>
          </Typography>

          <Typography
            variant="h1"
            component="h1"
            sx={{ fontSize: 'clamp(1.875rem, 1.4rem + 2.2vw, 2.75rem)' }}
          >
            {study.title}
          </Typography>

          <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
            {study.stack.map((tech) => (
              <Chip key={tech} label={tech} size="small" variant="outlined" />
            ))}
          </Stack>

          {study.link && (
            <Box>
              <Button
                variant="outlined"
                href={study.link.href}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<LaunchIcon sx={{ fontSize: 16 }} />}
              >
                {study.link.label}
              </Button>
            </Box>
          )}

          {study.confidential && (
            <Alert severity="info" variant="outlined" sx={{ borderRadius: 2 }}>
              Professional work, described at a high level — no internal service
              names, storage locations, proprietary schemas, or production
              architecture detail.
            </Alert>
          )}
        </Stack>

        <Divider sx={{ mb: 5 }} />

        <Stack component="article" spacing={4}>
          {body.map((section) => (
            <Stack key={section.heading} spacing={1} component="section">
              <Typography variant="h3" component="h2">
                {section.heading}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {section.text}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 6 }} />

        <Stack spacing={1}>
          <Typography variant="overline" color="text.secondary">
            Next
          </Typography>
          <Typography variant="h3" component="p">
            <Box
              component={RouterLink}
              to={`/work/${next.id}`}
              sx={{
                color: 'inherit',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                '&:hover': { color: 'primary.main' },
              }}
            >
              {next.title}
              <ArrowForwardIcon sx={{ fontSize: 22 }} />
            </Box>
          </Typography>
        </Stack>
      </Container>
    </>
  );
}
