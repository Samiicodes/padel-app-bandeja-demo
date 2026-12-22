import { router } from 'expo-router';

// One place for "go to this page", so every button uses the same addresses.

export const openTournament = (id: string) =>
  router.push({ pathname: '/tournaments/[id]', params: { id } });

export const openJoin = (id: string) =>
  router.push({ pathname: '/tournaments/[id]/join', params: { id } });

// "navigate" (not "push") so tapping a header icon while on that page doesn't stack a second copy
export const openProfile = () => router.navigate('/profile');
export const openFeed = () => router.navigate('/feed');
export const openMatches = () => router.navigate('/matches');
