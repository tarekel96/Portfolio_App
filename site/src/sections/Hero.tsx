import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { alpha } from '@mui/material/styles';
import { profile } from '../content';

export function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 10, md: 16 },
        // A single soft accent wash. No layered gradients.
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: (theme) =>
            `radial-gradient(60rem 32rem at 15% -10%, ${alpha(
              theme.palette.primary.main,
              theme.palette.mode === 'light' ? 0.09 : 0.16,
            )}, transparent 70%)`,
          pointerEvents: 'none',
        },
      }}
    >
      <Container sx={{ position: 'relative' }}>
        <Stack
          direction={{ xs: 'column-reverse', md: 'row' }}
          spacing={{ xs: 5, md: 8 }}
          sx={{ alignItems: 'center' }}
        >
          <Stack spacing={3} sx={{ flex: 1, minWidth: 0 }}>
            {/* Stacks on narrow screens; the separator only appears once the
                two halves actually sit on one line. */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 0, sm: 1 }}
              sx={{ alignItems: { xs: 'flex-start', sm: 'center' } }}
            >
              <Typography variant="overline" color="primary">
                {profile.title}
              </Typography>
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{ display: { xs: 'none', sm: 'block' } }}
              >
                ·
              </Typography>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                <PlaceOutlinedIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
                <Typography variant="overline" color="text.secondary">
                  {profile.location}
                </Typography>
              </Stack>
            </Stack>

            <Typography variant="h1" component="h1" sx={{ maxWidth: 980 }}>
              {profile.headline}
            </Typography>

            <Typography
              variant="subtitle1"
              color="text.secondary"
              sx={{ maxWidth: 660, fontSize: { md: '1.1875rem' } }}
            >
              {profile.subheadline}
            </Typography>

            <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5, pt: 1 }}>
              <Button
                variant="contained"
                size="large"
                href="#work"
                endIcon={<ArrowForwardIcon />}
              >
                Selected work
              </Button>
              <Button variant="outlined" size="large" href="#experience">
                Experience
              </Button>
              {profile.resumeUrl && (
                <Button
                  variant="text"
                  size="large"
                  href={profile.resumeUrl}
                  download
                  startIcon={<DownloadIcon />}
                >
                  Resume
                </Button>
              )}
            </Stack>
          </Stack>

          {profile.photoUrl && (
            <Avatar
              src={profile.photoUrl}
              alt={profile.name}
              sx={{
                width: { xs: 132, md: 216 },
                height: { xs: 132, md: 216 },
                border: '1px solid',
                borderColor: 'divider',
                flexShrink: 0,
              }}
            />
          )}
        </Stack>
      </Container>
    </Box>
  );
}
