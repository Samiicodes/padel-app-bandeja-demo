import { Stack } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BackLink } from '@/components/back-link';
import { Container } from '@/components/container';
import { Footer } from '@/components/footer';
import { Grid } from '@/components/grid';
import { Header } from '@/components/header';
import { LiveDot } from '@/components/live-dot';
import { MatchCard } from '@/components/match-card';
import { ScoreInputGrid } from '@/components/score-input-grid';
import { ScoreResult } from '@/components/score-result';
import { SectionHeader } from '@/components/section-header';
import { StatTile } from '@/components/stat-tile';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { activeMatchInfo, matchHistory, type Match } from '@/data/matches';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useMatchTracker } from '@/lib/matches-context';

// Your own matches, at /matches: the match you are playing now, where you type in the score, and
// the history of the ones you have played. The matches are made up.
export default function MatchesScreen() {
  const breakpoint = useBreakpoint();
  const desktop = breakpoint === 'desktop';
  const { parsed, saved } = useMatchTracker();
  const over = parsed.winner !== null;

  // The match being played, drawn with the same card as the history. Once the typed score is a
  // complete result, the card says Won or Lost.
  const activeMatch: Match = {
    ...activeMatchInfo,
    id: 'active',
    status: over ? 'finished' : 'live',
    minutes: over ? 0 : 41,
    winner: parsed.winner ?? undefined,
    mine: 0,
  };

  const history = [...saved, ...matchHistory];
  const won = history.filter((m) => m.winner === m.mine).length;
  const winRate = Math.round((won / history.length) * 100);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <Stack.Screen options={{ title: `Your matches | ${brand.name}` }} />
      <Header />

      <Container>
        <BackLink />
        <View style={{ marginTop: 8 }}>
          <SectionHeader title="Your matches" aside={`${history.length} played`} />
        </View>

        <View style={{ gap: 40, marginBottom: 56 }}>
          <View style={{ gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              {over ? null : <LiveDot size={11} />}
              <AppText variant="display" style={{ fontSize: 34, lineHeight: 34 }}>
                {over ? 'Match over' : 'Active match'}
              </AppText>
            </View>
            <View
              style={{
                flexDirection: desktop ? 'row' : 'column',
                alignItems: desktop ? 'flex-start' : 'stretch',
                gap: 20,
              }}>
              <View style={{ flex: desktop ? 1 : undefined }}>
                <MatchCard match={activeMatch} scoreArea={<ScoreInputGrid match={activeMatch} />} />
              </View>
              <View style={{ width: desktop ? 340 : undefined }}>
                <ScoreResult />
              </View>
            </View>
          </View>

          <View style={{ gap: 16 }}>
            <AppText variant="display" style={{ fontSize: 34, lineHeight: 34 }}>
              Match history
            </AppText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              <StatTile label="Played" value={history.length} wide={breakpoint !== 'phone'} />
              <StatTile label="Won" value={won} wide={breakpoint !== 'phone'} />
              <StatTile label="Lost" value={history.length - won} wide={breakpoint !== 'phone'} />
              <StatTile label="Win rate" value={`${winRate}%`} wide={breakpoint !== 'phone'} />
            </View>
            <Grid tablet={2} desktop={2}>
              {history.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </Grid>
          </View>
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}
