import { Stack } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BackLink } from '@/components/back-link';
import { Container } from '@/components/container';
import { Divider } from '@/components/divider';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Panel } from '@/components/panel';
import { ProfileBanner } from '@/components/profile-banner';
import { ProfileEditor } from '@/components/profile-editor';
import { ProfileRank } from '@/components/profile-rank';
import { ResultRow } from '@/components/result-row';
import { StatTile } from '@/components/stat-tile';
import { TournamentRow } from '@/components/tournament-row';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { profile } from '@/data/profile';
import { findTournament, type Tournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';

// The player's profile, at /profile. There are no accounts yet, so it shows one made-up player.
export default function ProfileScreen() {
  const breakpoint = useBreakpoint();
  const desktop = breakpoint === 'desktop';
  const [editing, setEditing] = useState(false);
  const winRate = Math.round((profile.wins / profile.played) * 100);

  const upcoming = profile.upcomingIds
    .map(findTournament)
    .filter((t): t is Tournament => t !== undefined);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }}>
      <Stack.Screen options={{ title: `Profile | ${brand.name}` }} />
      <Header />

      <Container>
        <BackLink />
        <ProfileBanner onEdit={editing ? undefined : () => setEditing(true)} />

        {editing ? (
          <View style={{ marginTop: 20 }}>
            <ProfileEditor onDone={() => setEditing(false)} />
          </View>
        ) : null}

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
              <StatTile label="Played" value={profile.played} wide={breakpoint !== 'phone'} />
              <StatTile label="Wins" value={profile.wins} wide={breakpoint !== 'phone'} />
              <StatTile label="Podiums" value={profile.podiums} wide={breakpoint !== 'phone'} />
              <StatTile label="Win rate" value={`${winRate}%`} wide={breakpoint !== 'phone'} />
            </View>

            {/* On a desktop the rank sits in the side column instead */}
            {desktop ? null : <ProfileRank />}

            <Panel title="Your upcoming tournaments" aside={`${upcoming.length} joined`}>
              {upcoming.length === 0 ? (
                <AppText variant="muted">You have not joined any tournaments yet.</AppText>
              ) : (
                <View style={{ gap: 16 }}>
                  {upcoming.map((t, index) => (
                    <View key={t.id} style={{ gap: 16 }}>
                      {index > 0 ? <Divider /> : null}
                      <TournamentRow tournament={t} />
                    </View>
                  ))}
                </View>
              )}
            </Panel>

            <Panel title="Recent results">
              <View style={{ gap: 16 }}>
                {profile.recentResults.map((r, index) => (
                  <View key={r.id} style={{ gap: 16 }}>
                    {index > 0 ? <Divider /> : null}
                    <ResultRow result={r} />
                  </View>
                ))}
              </View>
            </Panel>

            <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
              Demo only: this is a made-up player. Real accounts and profiles come later.
            </AppText>
          </View>

          {desktop ? (
            <View style={{ width: 340 }}>
              <ProfileRank />
            </View>
          ) : null}
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}
