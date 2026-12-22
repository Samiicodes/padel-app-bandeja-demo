import { View } from 'react-native';

import { colors } from '@/constants/theme';
import { mapEmbedUrl } from '@/lib/maps';

// The map in a web browser. (venue-map.tsx is the version used on iPhone and Android.)
export function VenueMap({
  latitude,
  longitude,
  height,
}: {
  latitude: number;
  longitude: number;
  height: number;
}) {
  return (
    <View
      style={{ height, borderRadius: 14, overflow: 'hidden', backgroundColor: colors.surfaceHigh }}>
      <iframe
        src={mapEmbedUrl(latitude, longitude)}
        title="Map showing where the club is"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0, width: '100%', height: '100%' }}
      />
    </View>
  );
}
