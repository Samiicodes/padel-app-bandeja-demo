import { useEffect, useState } from 'react';
import { Animated, Platform } from 'react-native';

import { colors } from '@/constants/theme';

// A small red dot that pulses, to show something is happening right now.
export function LiveDot({ size = 9 }: { size?: number }) {
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    // The browser can't use the phone's built-in animation engine, so it uses the normal one
    const useNativeDriver = Platform.OS !== 'web';
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.25, duration: 700, useNativeDriver }),
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.live,
        opacity,
      }}
    />
  );
}
