import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { ClipThumbnail } from '@/components/clip-thumbnail';
import { Divider } from '@/components/divider';
import { Icon } from '@/components/icons';
import { Panel } from '@/components/panel';
import { colors, radius } from '@/constants/theme';
import type { Post } from '@/data/posts';
import { findTournament } from '@/data/tournaments';
import { hoursAgoLabel } from '@/lib/format';
import { openTournament } from '@/lib/navigation';

// One post in the feed. Likes and comments work on the page but are not saved anywhere yet.
// `hidden` hides the post without removing it, so its likes survive switching filters.
export function PostCard({ post, hidden }: { post: Post; hidden?: boolean }) {
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const tournament = findTournament(post.tournamentId);
  const likes = post.likes + (liked ? 1 : 0);

  return (
    <View style={{ display: hidden ? 'none' : 'flex' }}>
      <Panel>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Avatar name={post.author} size={44} highlight={post.isHost} />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <AppText variant="title" style={{ fontSize: 21, lineHeight: 24 }}>
                {post.author}
              </AppText>
              {post.isHost ? (
                <View
                  style={{
                    paddingVertical: 1,
                    paddingHorizontal: 8,
                    borderRadius: radius.pill,
                    borderWidth: 1,
                    borderColor: colors.lime,
                  }}>
                  <AppText variant="label" style={{ fontSize: 11, color: colors.lime }}>
                    Host
                  </AppText>
                </View>
              ) : null}
            </View>
            <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
              {hoursAgoLabel(post.hoursAgo)}
            </AppText>
          </View>
        </View>

        <AppText variant="body">{post.text}</AppText>

        {post.clip ? <ClipThumbnail look={post.clip.look} duration={post.clip.duration} /> : null}

        {tournament ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => openTournament(tournament.id)}
            style={({ pressed }) => ({
              alignSelf: 'flex-start',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingVertical: 6,
              paddingLeft: 12,
              paddingRight: 8,
              borderRadius: radius.pill,
              backgroundColor: colors.surfaceHigh,
              borderWidth: 1,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            })}>
            <AppText variant="label" style={{ color: colors.text, fontSize: 13 }}>
              {tournament.name}
            </AppText>
            <Icon name="next" size={14} color={colors.textMuted} />
          </Pressable>
        ) : null}

        <Divider />

        <View style={{ flexDirection: 'row', gap: 24 }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={liked ? 'Unlike' : 'Like'}
            accessibilityState={{ selected: liked }}
            onPress={() => setLiked(!liked)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              paddingVertical: 4,
              opacity: pressed ? 0.7 : 1,
            })}>
            <Icon
              name="heart"
              size={22}
              color={liked ? colors.lime : colors.textMuted}
              fill={liked ? colors.lime : 'none'}
            />
            <AppText variant="label" style={{ fontSize: 15, color: liked ? colors.lime : colors.text }}>
              {likes}
            </AppText>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showComments ? 'Hide comments' : 'Show comments'}
            accessibilityState={{ expanded: showComments }}
            onPress={() => setShowComments(!showComments)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              paddingVertical: 4,
              opacity: pressed ? 0.7 : 1,
            })}>
            <Icon name="feed" size={22} color={showComments ? colors.lime : colors.textMuted} />
            <AppText
              variant="label"
              style={{ fontSize: 15, color: showComments ? colors.lime : colors.text }}>
              {post.comments.length}
            </AppText>
          </Pressable>
        </View>

        {showComments ? (
          <View style={{ gap: 14 }}>
            {post.comments.length === 0 ? (
              <AppText variant="muted" style={{ fontSize: 14 }}>
                No comments yet.
              </AppText>
            ) : (
              post.comments.map((comment, index) => (
                <View key={index} style={{ flexDirection: 'row', gap: 10 }}>
                  <Avatar name={comment.author} size={30} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="title" style={{ fontSize: 17, lineHeight: 20 }}>
                      {comment.author}
                    </AppText>
                    <AppText variant="body" style={{ fontSize: 15, lineHeight: 22 }}>
                      {comment.text}
                    </AppText>
                  </View>
                </View>
              ))
            )}
          </View>
        ) : null}
      </Panel>
    </View>
  );
}
