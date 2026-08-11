import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import { alpha } from '@mui/material/styles';
import { profile } from '../content';
import { socialIcons } from '../components/icons';

export function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 9, md: 14 },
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
          spacing={{ xs: 4, md: 8 }}
          sx={{ alignItems: 'center' }}
        >
          <Stack spacing={2.5} sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="overline" color="text.secondary">
              {profile.location}
            </Typography>

            <Typography variant="h1" component="h1">
              {profile.headline}
            </Typography>

            <Typography
              variant="subtitle1"
              color="text.secondary"
              sx={{ maxWidth: 620, fontSize: { md: '1.1875rem' } }}
            >
              {profile.subheadline}
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ flexWrap: 'wrap', gap: 1.5, alignItems: 'center', pt: 0.5 }}
            >
              <Button
                variant="contained"
                size="large"
                href="#work"
                endIcon={<ArrowForwardIcon />}
              >
                Selected work
              </Button>
              <Button variant="outlined" size="large" href="#contact">
                Get in touch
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

              <Stack direction="row" spacing={0.5}>
                {profile.links.map((link) => {
                  const Icon = socialIcons[link.icon];
                  const external = link.href.startsWith('http');
                  return (
                    <Tooltip key={link.label} title={link.label}>
                      <IconButton
                        href={link.href}
                        aria-label={link.label}
                        sx={{ color: 'text.secondary' }}
                        {...(external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        <Icon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  );
                })}
              </Stack>
            </Stack>
          </Stack>

          {profile.photoUrl && (
            <Avatar
              src={profile.photoUrl}
              alt={profile.name}
              sx={{
                width: { xs: 116, md: 200 },
                height: { xs: 116, md: 200 },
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
