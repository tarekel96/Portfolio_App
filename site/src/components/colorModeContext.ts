import { createContext, use } from 'react';
import type { ColorMode } from '../theme';

export interface ColorModeContextValue {
  mode: ColorMode;
  toggle: () => void;
}

/**
 * Kept in its own module so `ColorModeProvider.tsx` exports only a component —
 * mixing components and non-components in one file breaks Fast Refresh.
 */
export const ColorModeContext = createContext<ColorModeContextValue | null>(null);

export function useColorMode(): ColorModeContextValue {
  const ctx = use(ColorModeContext);
  if (!ctx) throw new Error('useColorMode must be used within a ColorModeProvider');
  return ctx;
}
