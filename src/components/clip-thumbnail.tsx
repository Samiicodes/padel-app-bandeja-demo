import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Line, Rect, Stop } from 'react-native-svg';

import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icons';
import { colors } from '@/constants/theme';

// There is no real video yet, so a highlight shows a drawn padel court from above, with the ball
// in a different spot and a different court colour for each `look`.
const looks = [
  { court: '#1E3FA8', ball: { x: 205, y: 62 } },
  { court: '#0F7B5F', ball: { x: 112, y: 118 } },
  { court: '#B4472B', ball: { x: 238, y: 100 } },
  { court: '#0E6BA8', ball: { x: 90, y: 70 } },
];

export function ClipThumbnail({ look, duration }: { look: number; duration: string }) {
  const { court, ball } = looks[look % looks.length];

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Highlight clip, ${duration}`}
      style={{
        aspectRatio: 16 / 9,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: colors.surfaceHigh,
      }}>
      <Svg width="100%" height="100%" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="clipBackground" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#14213F" />
            <Stop offset="1" stopColor="#080C14" />
          </LinearGradient>
          <LinearGradient id="clipFade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#000000" stopOpacity="0" />
            <Stop offset="1" stopColor="#000000" stopOpacity="0.6" />
          </LinearGradient>
        </Defs>
        <Rect width="320" height="180" fill="url(#clipBackground)" />
        {/* The court, its outline, service lines and the net */}
        <Rect x="36" y="18" width="248" height="144" rx="6" fill={court} />
        <Rect
          x="36"
          y="18"
          width="248"
          height="144"
          rx="6"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="2"
        />
        <Line x1="74" y1="18" x2="74" y2="162" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
        <Line x1="246" y1="18" x2="246" y2="162" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
        <Line x1="74" y1="90" x2="246" y2="90" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
        <Line x1="160" y1="14" x2="160" y2="166" stroke="#FFFFFF" strokeWidth="4" />
        {/* The ball, with a glow */}
        <Circle cx={ball.x} cy={ball.y} r="16" fill={colors.lime} fillOpacity="0.25" />
        <Circle cx={ball.x} cy={ball.y} r="7" fill={colors.lime} />
        <Rect x="0" y="90" width="320" height="90" fill="url(#clipFade)" />
      </Svg>

      {/* The play button in the middle */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 4,
            backgroundColor: 'rgba(8, 12, 20, 0.7)',
            borderWidth: 1.5,
            borderColor: 'rgba(244, 247, 251, 0.5)',
          }}>
          <Icon name="play" size={26} color={colors.lime} fill={colors.lime} />
        </View>
      </View>

      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <AppText variant="label" style={{ color: colors.text, fontSize: 12 }}>
          Demo clip
        </AppText>
        <AppText variant="label" style={{ color: colors.text, fontSize: 13 }}>
          {duration}
        </AppText>
      </View>
    </View>
  );
}
