import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icons';
import type { JoinEntry } from '@/components/join-form';
import { Panel } from '@/components/panel';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { dateTimeLabel, formatPrice } from '@/lib/format';
import { openTournament } from '@/lib/navigation';

// Shown after the form is sent: "You're in!" and a summary of what they signed up for.
export function JoinConfirmation({
  tournament: t,
  entry,
}: {
  tournament: Tournament;
  entry: JoinEntry;
}) {
  const phone = useBreakpoint() === 'phone';
  const firstName = entry.name.split(' ')[0];

  // keepCase: show the value as typed instead of in capitals (for an email address)
  const rows: { label: string; value: string; keepCase?: boolean }[] = [
    { label: 'Tournament', value: t.name },
    { label: 'When', value: dateTimeLabel(t.startsAt) },
    { label: 'Where', value: `${t.venue}, ${t.city}` },
    { label: 'Format', value: t.format },
    ...(entry.partner ? [{ label: 'Partner', value: entry.partner }] : []),
    { label: 'Host', value: t.host },
    { label: 'Entry', value: formatPrice(t.price) },
    { label: 'Email', value: entry.email, keepCase: true },
  ];

  return (
    <View style={{ gap: 20, marginTop: 20 }}>
      <View
        style={{
          gap: 18,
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
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: colors.lime,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="check" size={34} color={colors.onLime} />
        </View>
        <AppText
          variant="display"
          style={{ fontSize: phone ? 60 : 96, lineHeight: phone ? 56 : 90 }}>
          {"You're in!"}
        </AppText>
        <AppText variant="muted" style={{ fontSize: phone ? 17 : 19, lineHeight: 27, maxWidth: 520 }}>
          Thanks, {firstName}. You are signed up for {t.name}. See you on the court.
        </AppText>
      </View>

      <Panel title="Your booking">
        <View style={{ gap: 14 }}>
          {rows.map((row, index) => (
            <View key={row.label} style={{ gap: 14 }}>
              {index > 0 ? <View style={{ height: 1, backgroundColor: colors.border }} /> : null}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 16 }}>
                <AppText variant="label">{row.label}</AppText>
                <AppText
                  variant="title"
                  style={{
                    fontSize: 20,
                    lineHeight: 24,
                    flex: 1,
                    textAlign: 'right',
                    textTransform: row.keepCase ? 'none' : 'uppercase',
                  }}>
                  {row.value}
                </AppText>
              </View>
            </View>
          ))}
        </View>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          Demo only: nothing was saved and you were not charged.
        </AppText>
      </Panel>

      <View
        style={{
          flexDirection: phone ? 'column' : 'row',
          gap: 12,
          alignItems: phone ? 'stretch' : 'flex-start',
        }}>
        <Button label="Back to tournaments" onPress={() => router.replace('/')} />
        <Button label="View tournament" variant="secondary" onPress={() => openTournament(t.id)} />
      </View>
    </View>
  );
}
