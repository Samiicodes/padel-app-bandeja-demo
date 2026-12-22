import { useWindowDimensions } from 'react-native';

import { layout } from '@/constants/theme';

export type Breakpoint = 'phone' | 'tablet' | 'desktop';

// Tells a component which size of screen it is on, so it can adjust its layout.
export function useBreakpoint(): Breakpoint {
  const { width } = useWindowDimensions();
  if (width >= layout.desktopFrom) return 'desktop';
  if (width >= layout.tabletFrom) return 'tablet';
  return 'phone';
}
