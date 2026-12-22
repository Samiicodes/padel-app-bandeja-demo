import { Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, type ScrollViewInstance, View } from 'react-native';

import { BackLink } from '@/components/back-link';
import { Container } from '@/components/container';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JoinConfirmation } from '@/components/join-confirmation';
import { JoinForm, type JoinEntry } from '@/components/join-form';
import { JoinSummary } from '@/components/join-summary';
import { SectionHeader } from '@/components/section-header';
import { TournamentNotFound } from '@/components/tournament-not-found';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { findTournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';

// Joining a tournament. The address is /tournaments/<id>/join, for example /tournaments/t1/join
export default function JoinScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tournament = findTournament(id);
  const desktop = useBreakpoint() === 'desktop';
  const scrollRef = useRef<ScrollViewInstance>(null);
  // Empty until the form is sent. Then the page shows "You're in!" instead of the form.
  const [entry, setEntry] = useState<JoinEntry | null>(null);

  if (!tournament) return <TournamentNotFound />;
  const t = tournament;

  const handleSubmit = (submitted: JoinEntry) => {
    setEntry(submitted);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const summary = <JoinSummary tournament={t} />;
  const form = <JoinForm tournament={t} onSubmit={handleSubmit} />;

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: colors.bg }}
      // Lets the buttons work while the keyboard is open, and keeps the box you are typing in visible
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <Stack.Screen options={{ title: `Join ${t.name} | ${brand.name}` }} />
      <Header />

      <Container>
        {entry ? (
          <JoinConfirmation tournament={t} entry={entry} />
        ) : (
          <>
            <BackLink
              label="Back to tournament"
              fallback={{ pathname: '/tournaments/[id]', params: { id: t.id } }}
            />
            <View style={{ marginTop: 8 }}>
              <SectionHeader title={`Join ${t.name}`} />
            </View>
            {desktop ? (
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 20 }}>
                <View style={{ flex: 1 }}>{form}</View>
                <View style={{ width: 340 }}>{summary}</View>
              </View>
            ) : (
              <View style={{ gap: 20 }}>
                {summary}
                {form}
              </View>
            )}
          </>
        )}
        <View style={{ height: 56 }} />
      </Container>

      <Footer />
    </ScrollView>
  );
}
