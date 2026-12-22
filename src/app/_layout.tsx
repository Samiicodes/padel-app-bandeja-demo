import {
  BarlowCondensed_600SemiBold,
  BarlowCondensed_700Bold,
  BarlowCondensed_800ExtraBold_Italic,
  useFonts,
} from '@expo-google-fonts/barlow-condensed';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { brand } from '@/constants/brand';
import { colors } from '@/constants/theme';
import { MatchProvider } from '@/lib/matches-context';
import { ProfileProvider } from '@/lib/profile-context';

SplashScreen.preventAutoHideAsync();

// Wraps every page: loads the font once, then shows whichever page is open.
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    BarlowCondensed_800ExtraBold_Italic,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <ProfileProvider>
      <MatchProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            title: brand.name,
            contentStyle: { backgroundColor: colors.bg },
          }}
        />
      </MatchProvider>
    </ProfileProvider>
  );
}
