import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { FilterChips } from '@/components/filter-chips';
import { Panel } from '@/components/panel';
import { TextField } from '@/components/text-field';
import { profileLevels } from '@/data/profile';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useProfileDetails } from '@/lib/profile-context';

const levelOptions = profileLevels.map((level) => ({ value: level, label: level }));

// The form that opens when you press "Edit profile". Save updates the profile and the feed.
export function ProfileEditor({ onDone }: { onDone: () => void }) {
  const phone = useBreakpoint() === 'phone';
  const { details, setDetails } = useProfileDetails();

  const [name, setName] = useState(details.name);
  const [level, setLevel] = useState(details.level);
  const [homeClub, setHomeClub] = useState(details.homeClub);
  const [city, setCity] = useState(details.city);
  const [triedToSave, setTriedToSave] = useState(false);

  const nameError = name.trim() ? '' : 'Please enter your name';

  const save = () => {
    setTriedToSave(true);
    if (nameError) return;
    setDetails({ name: name.trim(), level, homeClub: homeClub.trim(), city: city.trim() });
    onDone();
  };

  return (
    <Panel title="Edit profile">
      <View style={{ gap: 20, paddingTop: 6 }}>
        <TextField
          label="Your name"
          value={name}
          onChangeText={setName}
          error={triedToSave ? nameError : undefined}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
        />

        <View style={{ gap: 8 }}>
          <AppText variant="label">Level</AppText>
          <FilterChips options={levelOptions} value={level} onChange={setLevel} />
        </View>

        <TextField
          label="Home club"
          value={homeClub}
          onChangeText={setHomeClub}
          placeholder="e.g. Kingsway Padel Club"
          autoCapitalize="words"
        />
        <TextField
          label="City"
          value={city}
          onChangeText={setCity}
          placeholder="e.g. Manchester"
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={save}
        />

        <View style={{ flexDirection: phone ? 'column' : 'row', gap: 12 }}>
          <Button label="Save changes" onPress={save} />
          <Button label="Cancel" variant="secondary" onPress={onDone} />
        </View>
        <AppText variant="muted" style={{ fontSize: 14, lineHeight: 20 }}>
          Demo only: changes show while the app is open but are not saved.
        </AppText>
      </View>
    </Panel>
  );
}
