import { ScrollView } from 'react-native';

import { AppText } from '@/components/app-text';
import { BackLink } from '@/components/back-link';
import { Container } from '@/components/container';
import { Header } from '@/components/header';
import { Panel } from '@/components/panel';
import { colors } from '@/constants/theme';

// Shown if someone opens an address for a tournament that doesn't exist
export function TournamentNotFound() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header />
      <Container>
        <BackLink />
        <Panel title="Not found">
          <AppText variant="title">{"We can't find that tournament"}</AppText>
          <AppText variant="muted">It may have finished, or the link may be wrong.</AppText>
        </Panel>
      </Container>
    </ScrollView>
  );
}
