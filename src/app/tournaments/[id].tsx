import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { BackLink } from '@/components/back-link';
import { Container } from '@/components/container';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JoinBar, JoinCard } from '@/components/join-panel';
import { Panel } from '@/components/panel';
import { PlayersList } from '@/components/players-list';
import { TournamentBanner } from '@/components/tournament-banner';
import { TournamentNotFound } from '@/components/tournament-not-found';
import { VenueLocation } from '@/components/venue-location';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { formatGuide } from '@/data/formats';
import { findTournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { dayShort, monthShort, timeLabel } from '@/lib/format';

// One tournament. The address is /tournaments/<id>, for example /tournaments/t1
export default function TournamentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tournament = findTournament(id);
  const desktop = useBreakpoint() === 'desktop';
  const insets = useSafeAreaInsets();

  if (!tournament) return <TournamentNotFound />;
  const t = tournament;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Stack.Screen options={{ title: `${t.name} | ${brand.name}` }} />
      <ScrollView
        // On a phone, leave room so the Join bar doesn't cover the bottom of the page
        contentContainerStyle={{ paddingBottom: desktop ? 0 : 90 + insets.bottom }}>
        <Header />

        <Container>
          <BackLink />
          <TournamentBanner tournament={t} />

          <View
            style={{
              flexDirection: desktop ? 'row' : 'column',
              alignItems: 'flex-start',
              gap: 20,
              marginTop: 20,
              marginBottom: 56,
            }}>
            <View style={{ flex: desktop ? 1 : undefined, alignSelf: 'stretch', gap: 20 }}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                <Fact
                  label="When"
                  value={`${dayShort(t.startsAt)} ${t.startsAt.getDate()} ${monthShort(t.startsAt)}`}
                  sub={`Starts ${timeLabel(t.startsAt)}`}
                />
                <Fact label="Where" value={t.venue} sub={t.city} />
                <Fact label="Level" value={t.level} />
                <Fact label="Length" value={t.duration} />
              </View>

              <Panel title="About">
                <AppText variant="muted" style={{ fontSize: 17, lineHeight: 26 }}>
                  {t.description}
                </AppText>
              </Panel>

              {/* On a desktop the map sits under the Join card instead */}
              {desktop ? null : <VenueLocation tournament={t} />}

              <Panel title={`How ${t.format} works`}>
                <View style={{ gap: 14 }}>
                  {formatGuide[t.format].map((step, index) => (
                    <View key={step} style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                      <View
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: colors.limeSoft,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                        <AppText
                          variant="title"
                          style={{ fontSize: 16, lineHeight: 18, color: colors.lime }}>
                          {index + 1}
                        </AppText>
                      </View>
                      <AppText variant="body" style={{ flex: 1 }}>
                        {step}
                      </AppText>
                    </View>
                  ))}
                </View>
              </Panel>

              <PlayersList tournament={t} />
            </View>

            {desktop ? (
              <View style={{ width: 340, gap: 20 }}>
                <JoinCard tournament={t} />
                <VenueLocation tournament={t} />
              </View>
            ) : null}
          </View>
        </Container>

        <Footer />
      </ScrollView>

      {desktop ? null : <JoinBar tournament={t} />}
    </View>
  );
}

// One small box of key information, such as "Where" or "Level"
function Fact({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <View
      style={{
        flexBasis: '47%',
        flexGrow: 1,
        gap: 6,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 16,
      }}>
      <AppText variant="label">{label}</AppText>
      <AppText variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
        {value}
      </AppText>
      {sub ? (
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          {sub}
        </AppText>
      ) : null}
    </View>
  );
}
