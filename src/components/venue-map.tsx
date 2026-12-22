import { View } from 'react-native';
import { WebView } from 'react-native-webview';

import { colors } from '@/constants/theme';
import { mapEmbedHtml } from '@/lib/maps';

// The map on iPhone and Android. (venue-map.web.tsx is the version used in a web browser.)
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
      <WebView
        // originWhitelist is needed to show a page we write ourselves, instead of a web address
        originWhitelist={['*']}
        source={{ html: mapEmbedHtml(latitude, longitude) }}
        style={{ flex: 1, backgroundColor: colors.surfaceHigh }}
        nestedScrollEnabled
      />
    </View>
  );
}
