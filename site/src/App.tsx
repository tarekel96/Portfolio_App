import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { ColorModeProvider } from './components/ColorModeProvider';
import { Layout } from './components/Layout';
import Home from './pages/Home';

// Case study pages are code-split; the home page ships in the main bundle.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '60vh' }}>
      <CircularProgress size={28} aria-label="Loading" />
    </Box>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ColorModeProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="work/:id" element={<CaseStudyPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ColorModeProvider>
    </HelmetProvider>
  );
}
