import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Restores scroll position on navigation. Without this, moving from the home
 * page to a case study keeps the previous scroll offset. In-page hash links are
 * left alone so anchor navigation still works.
 */
function useScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
}

export function Layout() {
  useScrollReset();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <Link
        href="#main"
        sx={{
          position: 'absolute',
          left: 16,
          top: -64,
          zIndex: (theme) => theme.zIndex.appBar + 1,
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          '&:focus': { top: 16 },
        }}
      >
        Skip to content
      </Link>

      <Header />

      <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1, pt: { xs: 8, md: 9 } }}>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
}
