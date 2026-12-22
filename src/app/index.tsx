import { ScrollView, View } from 'react-native';

import { Container } from '@/components/container';
import { Footer } from '@/components/footer';
import { Grid } from '@/components/grid';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { RankedTeaser } from '@/components/ranked-teaser';
import { SectionHeader } from '@/components/section-header';
import { TournamentCard } from '@/components/tournament-card';
import { WinnerCard } from '@/components/winner-card';
import { colors } from '@/constants/theme';
import { tournaments } from '@/data/tournaments';
import { recentWinners } from '@/data/winners';

// The home page. To add another page, create a new file next to this one in src/app/.
export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header />

      <Container>
        <Hero />

        <View style={{ marginTop: 56 }}>
          <SectionHeader title="Upcoming tournaments" aside={`${tournaments.length} open`} />
          <Grid tablet={2} desktop={3}>
            {tournaments.map((t) => (
              <TournamentCard key={t.id} tournament={t} />
            ))}
          </Grid>
        </View>

        <View style={{ marginTop: 56 }}>
          <SectionHeader title="Recent winners" />
          <Grid tablet={2} desktop={4}>
            {recentWinners.map((w) => (
              <WinnerCard key={w.id} winner={w} />
            ))}
          </Grid>
        </View>

        <View style={{ marginTop: 40, marginBottom: 56 }}>
          <RankedTeaser />
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}
