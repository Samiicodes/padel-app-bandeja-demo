import { Children, type ReactNode } from 'react';
import { View } from 'react-native';

import { useBreakpoint } from '@/hooks/use-breakpoint';

type Props = {
  children: ReactNode;
  // How many cards per row on a tablet and on a desktop. A phone always gets one.
  tablet?: number;
  desktop?: number;
  gap?: number;
};

export function Grid({ children, tablet = 2, desktop = 3, gap = 16 }: Props) {
  const breakpoint = useBreakpoint();
  const columns = breakpoint === 'desktop' ? desktop : breakpoint === 'tablet' ? tablet : 1;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -gap / 2 }}>
      {Children.map(children, (child) => (
        <View style={{ width: `${100 / columns}%`, padding: gap / 2 }}>{child}</View>
      ))}
    </View>
  );
}
