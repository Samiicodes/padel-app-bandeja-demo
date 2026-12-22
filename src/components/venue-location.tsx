import { Linking } from 'react-native';

import { Button } from '@/components/button';
import { Panel } from '@/components/panel';
import { VenueMap } from '@/components/venue-map';
import type { Tournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { mapOpenUrl } from '@/lib/maps';

// A Google map showing where the club is, plus a button to open it in the full Google Maps.
export function VenueLocation({ tournament: t }: { tournament: Tournament }) {
  // On a desktop the map sits in the narrow side column, so it is a bit shorter there
  const height = { phone: 240, tablet: 320, desktop: 260 }[useBreakpoint()];

  return (
    <Panel title="Where to find us">
      <VenueMap latitude={t.latitude} longitude={t.longitude} height={height} />
      <Button
        label="Open in Google Maps"
        variant="secondary"
        fullWidth
        onPress={() => Linking.openURL(mapOpenUrl(t.latitude, t.longitude))}
      />
    </Panel>
  );
}
