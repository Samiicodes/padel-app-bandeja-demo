import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { colors, radius } from '@/constants/theme';
import { profile } from '@/data/profile';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useProfileDetails } from '@/lib/profile-context';

// The big panel at the top of the profile: photo (initials for now), name, level and home club.
// Pass `onEdit` to show the "Edit profile" button.
export function ProfileBanner({ onEdit }: { onEdit?: () => void }) {
  const phone = useBreakpoint() === 'phone';
  const { details } = useProfileDetails();
  const homeClub = [details.homeClub, details.city].filter(Boolean).join(', ');

  return (
    <View
      style={{
        gap: 20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
        overflow: 'hidden',
        padding: phone ? 24 : 40,
      }}>
      {/* The same glowing ball as the other pages */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: phone ? -90 : -140,
          right: phone ? -90 : -100,
          width: phone ? 240 : 420,
          height: phone ? 240 : 420,
          borderRadius: 999,
          backgroundColor: colors.limeSoft,
        }}
      />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: phone ? 16 : 24 }}>
        <Avatar name={details.name} size={phone ? 76 : 112} highlight />
        <View style={{ flex: 1, gap: 10 }}>
          <AppText
            variant="display"
            style={{ fontSize: phone ? 44 : 76, lineHeight: phone ? 42 : 72 }}>
            {details.name}
          </AppText>
          <View
            style={{
              alignSelf: 'flex-start',
              paddingVertical: 4,
              paddingHorizontal: 12,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: colors.lime,
            }}>
            <AppText variant="label" style={{ color: colors.lime, letterSpacing: 1.2 }}>
              {details.level}
            </AppText>
          </View>
        </View>
      </View>

      <View style={{ gap: 2 }}>
        {homeClub ? <AppText variant="muted">Home club: {homeClub}</AppText> : null}
        <AppText variant="muted">Member since {profile.memberSince}</AppText>
      </View>

      {onEdit ? (
        <View style={{ alignItems: phone ? 'stretch' : 'flex-start' }}>
          <Button label="Edit profile" variant="secondary" onPress={onEdit} />
        </View>
      ) : null}
    </View>
  );
}
