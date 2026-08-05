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

  return (
    <>
      <Seo
        title={study.title}
        description={study.summary}
        path={`/work/${study.id}`}
      />

      {/* Narrower than the site container — long-form prose reads better at
          roughly 75 characters per line. */}
      <Container maxWidth={false} sx={{ py: { xs: 5, md: 8 }, maxWidth: 880 }}>
        <Button
          component={RouterLink}
          to="/#work"
          startIcon={<ArrowBackIcon />}
          sx={{ ml: -1.5, mb: 4, color: 'text.secondary' }}
        >
          All work
        </Button>

        <Stack component="header" spacing={2.5} sx={{ mb: 5 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Typography variant="overline" color="primary">
              {study.category}
            </Typography>
            <Typography variant="overline" color="text.secondary">
              {study.context} · {study.period}
            </Typography>
          </Stack>

          <Typography variant="h1" component="h1" sx={{ fontSize: 'clamp(2rem, 1.4rem + 2.4vw, 3rem)' }}>
            {study.title}
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            {study.summary}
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
              This is professional work. The description below is intentionally
              high level — no internal service names, storage locations,
              proprietary schemas, or production architecture detail.
            </Alert>
          )}
        </Stack>

        <Divider sx={{ mb: 5 }} />

        <Stack component="article" spacing={5}>
          {study.sections.map((section) => (
            <Stack key={section.heading} spacing={2} component="section">
              <Typography variant="h3" component="h2">
                {section.heading}
              </Typography>

              {section.body?.map((paragraph) => (
                <Typography
                  key={paragraph.slice(0, 32)}
                  variant="body1"
                  color="text.secondary"
                >
                  {paragraph}
                </Typography>
              ))}

              {section.points && (
                <Stack component="ul" spacing={1.25} sx={{ m: 0, pl: 2.5 }}>
                  {section.points.map((point) => (
                    <Typography
                      key={point.slice(0, 32)}
                      component="li"
                      variant="body1"
                      color="text.secondary"
                    >
                      {point}
                    </Typography>
                  ))}
                </Stack>
              )}
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 6 }} />

        <Stack spacing={1.5}>
          <Typography variant="overline" color="text.secondary">
            Next case study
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
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 620 }}>
            {next.summary}
          </Typography>
        </Stack>
      </Container>
    </>
  );
}
