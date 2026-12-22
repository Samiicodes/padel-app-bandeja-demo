import { Stack } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { BackLink } from '@/components/back-link';
import { Composer } from '@/components/composer';
import { Container } from '@/components/container';
import { Divider } from '@/components/divider';
import { FilterChips } from '@/components/filter-chips';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Panel } from '@/components/panel';
import { PostCard } from '@/components/post-card';
import { SectionHeader } from '@/components/section-header';
import { TournamentRow } from '@/components/tournament-row';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { demoPosts, type Post } from '@/data/posts';
import { tournaments } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useProfileDetails } from '@/lib/profile-context';

type Filter = 'all' | 'highlight' | 'chat';

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'highlight', label: 'Highlights' },
  { value: 'chat', label: 'Chat' },
];

// The community feed, at /feed. Posts are made up, and new posts are only kept until the page
// is closed, because there is no database yet.
export default function FeedScreen() {
  const desktop = useBreakpoint() === 'desktop';
  const { details } = useProfileDetails();
  const [posts, setPosts] = useState<Post[]>(demoPosts);
  const [filter, setFilter] = useState<Filter>('all');

  const isShown = (post: Post) => filter === 'all' || post.kind === filter;

  const addPost = (text: string) => {
    const newPost: Post = {
      id: `mine-${Date.now()}`,
      author: details.name,
      hoursAgo: 0,
      kind: 'chat',
      text,
      likes: 0,
      comments: [],
    };
    setPosts((current) => [newPost, ...current]);
    // Make sure the new post is visible, whichever filter was picked
    setFilter('all');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <Stack.Screen options={{ title: `Community | ${brand.name}` }} />
      <Header />

      <Container>
        <BackLink />
        <View style={{ marginTop: 8 }}>
          <SectionHeader title="Community" aside={`${posts.filter(isShown).length} posts`} />
        </View>

        <View
          style={{
            flexDirection: desktop ? 'row' : 'column',
            alignItems: 'flex-start',
            gap: 20,
            marginBottom: 56,
          }}>
          <View style={{ flex: desktop ? 1 : undefined, alignSelf: 'stretch', gap: 20 }}>
            <Composer onPost={addPost} />
            <FilterChips options={filters} value={filter} onChange={setFilter} />
            {posts.map((post) => (
              <PostCard key={post.id} post={post} hidden={!isShown(post)} />
            ))}
          </View>

          {desktop ? (
            <View style={{ width: 340 }}>
              <Panel title="Coming up">
                <View style={{ gap: 16 }}>
                  {tournaments.slice(0, 3).map((t, index) => (
                    <View key={t.id} style={{ gap: 16 }}>
                      {index > 0 ? <Divider /> : null}
                      <TournamentRow tournament={t} />
                    </View>
                  ))}
                </View>
              </Panel>
            </View>
          ) : null}
        </View>
      </Container>

      <Footer />
    </ScrollView>
  );
}
