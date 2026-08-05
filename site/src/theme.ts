import { createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';

/**
 * Design tokens.
 *
 * A small, deliberate palette — one accent, a neutral ramp, and semantic
 * surfaces. Change a value here and it propagates everywhere; components should
 * not hardcode colors.
 */
const tokens = {
  light: {
    accent: '#2450C8',
    accentHover: '#1B3FA5',
    bg: '#FFFFFF',
    surface: '#F6F7F9',
    surfaceRaised: '#FFFFFF',
    border: '#E2E5EB',
    text: '#0E1420',
    textMuted: '#57627A',
  },
  dark: {
    accent: '#8AAEFF',
    accentHover: '#A6C2FF',
    bg: '#0A0D14',
    surface: '#111621',
    surfaceRaised: '#161C2A',
    border: '#242C3D',
    text: '#E9EDF5',
    textMuted: '#98A3B8',
  },
} as const;

export type ColorMode = keyof typeof tokens;

const fontStack = [
  '"Inter Variable"',
  'Inter',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  'sans-serif',
].join(', ');

const monoStack = [
  '"SFMono-Regular"',
  'Menlo',
  'Consolas',
  '"Liberation Mono"',
  'monospace',
].join(', ');

const shared: ThemeOptions = {
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: fontStack,
    // Fluid type: scales with the viewport, no breakpoint jumps.
    h1: {
      fontSize: 'clamp(2rem, 1.25rem + 3.4vw, 3.75rem)',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.08,
    },
    h2: {
      fontSize: 'clamp(1.75rem, 1.3rem + 1.8vw, 2.5rem)',
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.15,
    },
    h3: {
      fontSize: 'clamp(1.35rem, 1.15rem + 0.8vw, 1.75rem)',
      fontWeight: 650,
      letterSpacing: '-0.02em',
      lineHeight: 1.25,
    },
    h4: {
      fontSize: '1.125rem',
      fontWeight: 650,
      letterSpacing: '-0.01em',
      lineHeight: 1.35,
    },
    h5: { fontSize: '1rem', fontWeight: 650, letterSpacing: '-0.005em' },
    h6: { fontSize: '0.9375rem', fontWeight: 650 },
    subtitle1: { fontSize: '1.125rem', lineHeight: 1.6, fontWeight: 400 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.65 },
    button: { textTransform: 'none', fontWeight: 550, letterSpacing: 0 },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 650,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
    },
  },
};

function buildTheme(mode: ColorMode): Theme {
  const t = tokens[mode];

  return createTheme({
    ...shared,
    palette: {
      mode,
      primary: { main: t.accent, dark: t.accentHover, contrastText: mode === 'light' ? '#FFFFFF' : '#0A0D14' },
      background: { default: t.bg, paper: t.surfaceRaised },
      text: { primary: t.text, secondary: t.textMuted },
      divider: t.border,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': {
            '--surface': t.surface,
            '--surface-raised': t.surfaceRaised,
            '--border': t.border,
            '--mono': monoStack,
            colorScheme: mode,
          },
          html: { scrollBehavior: 'smooth' },
          // Anchored sections must clear the fixed header.
          '[id]': { scrollMarginTop: '84px' },
          body: { WebkitFontSmoothing: 'antialiased' },
          // Honour the OS reduced-motion preference everywhere, including
          // MUI's own transitions.
          '@media (prefers-reduced-motion: reduce)': {
            html: { scrollBehavior: 'auto' },
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '0.01ms !important',
              scrollBehavior: 'auto !important',
            },
          },
          '::selection': {
            background: t.accent,
            color: mode === 'light' ? '#FFFFFF' : '#0A0D14',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 8, paddingInline: 18, paddingBlock: 9 },
          sizeLarge: { paddingInline: 24, paddingBlock: 12, fontSize: '1rem' },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 6, fontWeight: 500, fontSize: '0.8125rem' },
          outlined: { borderColor: t.border },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none' },
          outlined: { borderColor: t.border },
        },
      },
      MuiLink: {
        defaultProps: { underline: 'hover' },
        styleOverrides: { root: { fontWeight: 500 } },
      },
      MuiContainer: {
        defaultProps: { maxWidth: 'lg' },
      },
      MuiTooltip: {
        styleOverrides: { tooltip: { fontSize: '0.8125rem' } },
      },
    },
  });
}

export const lightTheme = buildTheme('light');
export const darkTheme = buildTheme('dark');
