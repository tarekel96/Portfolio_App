import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { profile } from '../content';
import { socialIcons } from './icons';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{ borderTop: '1px solid', borderColor: 'divider', py: 5 }}
    >
      <Container>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {profile.name}
          </Typography>

          <Stack direction="row" spacing={0.5}>
            {profile.links.map((link) => {
              const Icon = socialIcons[link.icon];
              const external = link.href.startsWith('http');
              return (
                <Tooltip key={link.label} title={link.label}>
                  <IconButton
                    href={link.href}
                    aria-label={link.label}
                    size="small"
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
      </Container>
    </Box>
  );
}
