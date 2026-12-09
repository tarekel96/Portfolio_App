import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { ColorModeProvider } from './components/ColorModeProvider';
import { Layout } from './components/Layout';
import { portfolioPage } from './content';
import Home from './pages/Home';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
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
    <ColorModeProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<Navigate to="/#about" replace />} />
              <Route path="resume" element={<Navigate to="/#experience" replace />} />
              <Route path={portfolioPage.path} element={<PortfolioPage />} />
              <Route path="work/:id" element={<CaseStudyPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ColorModeProvider>
  );
}
