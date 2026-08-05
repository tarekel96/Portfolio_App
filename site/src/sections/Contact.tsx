import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DownloadIcon from '@mui/icons-material/Download';
import { Section } from '../components/Section';
import { profile } from '../content';
import { socialIcons } from '../components/icons';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <Stack spacing={4} sx={{ maxWidth: 640 }}>
        <Typography variant="subtitle1" color="text.secondary">
          I am always happy to talk about backend architecture, AWS platform work,
          or AI-powered application design. The fastest way to reach me is email.
        </Typography>

        <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1.5 }}>
          {/* Email leads, since the copy above says it is the fastest route. */}
          {[...profile.links]
            .sort((a, b) => Number(b.icon === 'email') - Number(a.icon === 'email'))
            .map((link) => {
            const Icon = socialIcons[link.icon];
            const external = link.href.startsWith('http');
            return (
              <Button
                key={link.label}
                href={link.href}
                variant={link.icon === 'email' ? 'contained' : 'outlined'}
                size="large"
                startIcon={<Icon />}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.icon === 'email' ? profile.email : link.label}
              </Button>
            );
          })}

          {profile.resumeUrl && (
            <Button
              href={profile.resumeUrl}
              download
              variant="outlined"
              size="large"
              startIcon={<DownloadIcon />}
            >
              Download resume
            </Button>
          )}
        </Stack>
      </Stack>
    </Section>
  );
}
