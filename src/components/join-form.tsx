import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Panel } from '@/components/panel';
import { TextField } from '@/components/text-field';
import { colors } from '@/constants/theme';
import type { Tournament } from '@/data/tournaments';
import { formatPrice } from '@/lib/format';

export type JoinEntry = { name: string; email: string; partner: string };

// The sign-up form. Nothing is saved anywhere yet: it just hands the answers to the page.
export function JoinForm({
  tournament: t,
  onSubmit,
}: {
  tournament: Tournament;
  onSubmit: (entry: JoinEntry) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [partner, setPartner] = useState('');
  const [triedToSubmit, setTriedToSubmit] = useState(false);

  // Americano: you get a new partner every round. The other formats need a partner up front.
  const needsPartner = t.format !== 'Americano';

  const errors = {
    name: name.trim() ? '' : 'Please enter your name',
    email: /^\S+@\S+\.\S+$/.test(email.trim()) ? '' : 'Please enter a valid email address',
    partner: !needsPartner || partner.trim() ? '' : "Please enter your partner's name",
  };
  const isValid = !errors.name && !errors.email && !errors.partner;

  // Only show problems once they have pressed the button, not while they are still typing
  const problem = (field: keyof typeof errors) => (triedToSubmit ? errors[field] : undefined);

  const submit = () => {
    setTriedToSubmit(true);
    if (!isValid) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      partner: needsPartner ? partner.trim() : '',
    });
  };

  return (
    <Panel title="Sign up">
      <View style={{ gap: 20, paddingTop: 6 }}>
        <TextField
          label="Your name"
          value={name}
          onChangeText={setName}
          error={problem('name')}
          placeholder="e.g. Alex Morgan"
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
        />
        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          error={problem('email')}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType={needsPartner ? 'next' : 'done'}
          onSubmitEditing={needsPartner ? undefined : submit}
        />

        {needsPartner ? (
          <TextField
            label="Your partner's name"
            value={partner}
            onChangeText={setPartner}
            error={problem('partner')}
            hint="You play with the same partner all day."
            placeholder="e.g. Sam Patel"
            autoCapitalize="words"
            returnKeyType="done"
            onSubmitEditing={submit}
          />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.lime }} />
            <AppText variant="muted" style={{ flex: 1 }}>
              No partner needed. You get a new one every round.
            </AppText>
          </View>
        )}

        <View style={{ gap: 12 }}>
          <Button label={`Join for ${formatPrice(t.price)}`} fullWidth onPress={submit} />
          <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20, textAlign: 'center' }}>
            Demo only: nothing is saved and you will not be charged.
          </AppText>
        </View>
      </View>
    </Panel>
  );
}
