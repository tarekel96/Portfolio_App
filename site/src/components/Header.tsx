import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { profile, sections } from '../content';
import { useColorMode } from './colorModeContext';

/**
 * Tracks which home-page section is in view so the nav can highlight it.
 * Returns an empty string when no section is active (e.g. on a case study page).
 */
function useActiveSection(enabled: boolean): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!enabled) {
      setActive('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      // Bias the detection band toward the upper third of the viewport so the
      // highlight matches what the reader is actually looking at.
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 },
    );

    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome);
  const { mode, toggle } = useColorMode();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Section links are anchors on the home page and root-relative links elsewhere.
  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <AppBar
        position="fixed"
        color="transparent"
        sx={{
          backdropFilter: 'blur(12px)',
          backgroundColor: (theme) =>
            scrolled ? alpha(theme.palette.background.default, 0.82) : 'transparent',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'divider' : 'transparent',
          transition: 'background-color 160ms ease, border-color 160ms ease',
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, gap: 2 }}>
            <Typography
              component={RouterLink}
              to="/"
              variant="h6"
              sx={{
                color: 'text.primary',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                fontSize: { xs: '1.0625rem', md: '1.1875rem' },
              }}
            >
              Tarek El-Hajjaoui
            </Typography>

            <Box sx={{ flexGrow: 1 }} />

            <Stack
              direction="row"
              spacing={0.5}
              component="nav"
              aria-label="Sections"
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {sections.map(({ id, label }) => (
                <Button
                  key={id}
                  href={hrefFor(id)}
                  size="small"
                  aria-current={active === id ? 'true' : undefined}
                  sx={{
                    color: active === id ? 'primary.main' : 'text.secondary',
                    fontWeight: active === id ? 650 : 500,
                    '&:hover': { color: 'text.primary', backgroundColor: 'transparent' },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Stack>

            <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
              <IconButton
                onClick={toggle}
                aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                sx={{ color: 'text.secondary' }}
              >
                {mode === 'light' ? (
                  <DarkModeOutlinedIcon fontSize="small" />
                ) : (
                  <LightModeOutlinedIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>

            {profile.resumeUrl && (
              <Button
                variant="outlined"
                size="small"
                href={profile.resumeUrl}
                download
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Resume
              </Button>
            )}

            <IconButton
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              sx={{ display: { md: 'none' }, color: 'text.secondary' }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 264 } } }}
      >
        <Stack direction="row" sx={{ justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
            <CloseIcon />
          </IconButton>
        </Stack>
        <Divider />
        <List component="nav" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <ListItemButton key={id} href={hrefFor(id)} onClick={() => setDrawerOpen(false)}>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
          {profile.resumeUrl && (
            <ListItemButton href={profile.resumeUrl} download onClick={() => setDrawerOpen(false)}>
              <ListItemText primary="Resume" />
            </ListItemButton>
          )}
        </List>
      </Drawer>
    </>
  );
}
