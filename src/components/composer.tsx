import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { LockIcon } from '@/components/lock-icon';
import { Panel } from '@/components/panel';
import { TextField } from '@/components/text-field';
import { colors, radius } from '@/constants/theme';
import { useProfileDetails } from '@/lib/profile-context';

// The box at the top of the feed for writing a post.
export function Composer({ onPost }: { onPost: (text: string) => void }) {
  const { details } = useProfileDetails();
  const [text, setText] = useState('');
  const canPost = text.trim().length > 0;

  const post = () => {
    if (!canPost) return;
    onPost(text.trim());
    setText('');
  };

  return (
    <Panel>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
        <Avatar name={details.name} size={44} highlight />
        <View style={{ flex: 1 }}>
          <TextField
            label="Share with the community"
            value={text}
            onChangeText={setText}
            placeholder="Share a highlight or start a conversation…"
            multiline
            maxLength={280}
          />
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}>
        {/* Uploading clips is a later feature, so this is locked for now */}
        <View
          accessible
          accessibilityLabel="Add a clip. Coming soon. This feature is locked."
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 8,
            paddingHorizontal: 14,
            borderRadius: radius.pill,
            borderWidth: 1.5,
            borderStyle: 'dashed',
            borderColor: colors.border,
          }}>
          <LockIcon size={18} />
          <View>
            <AppText variant="label" style={{ fontSize: 14, color: colors.locked }}>
              Add a clip
            </AppText>
            <AppText variant="label" style={{ fontSize: 11, letterSpacing: 1 }}>
              Coming soon
            </AppText>
          </View>
        </View>

        <Button label="Post" disabled={!canPost} onPress={post} />
      </View>
    </Panel>
  );
}
