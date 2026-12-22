import { createContext, useContext, useState, type ReactNode } from 'react';

import { profile } from '@/data/profile';

// The parts of the profile a player can edit.
export type ProfileDetails = { name: string; level: string; homeClub: string; city: string };

type ProfileContextValue = {
  details: ProfileDetails;
  setDetails: (details: ProfileDetails) => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

// Keeps the player's editable details in one place, so a change on the profile page also shows
// on the feed. They are only remembered while the app is open, because there is no database yet.
export function ProfileProvider({ children }: { children: ReactNode }) {
  const [details, setDetails] = useState<ProfileDetails>({
    name: profile.name,
    level: profile.level,
    homeClub: profile.homeClub,
    city: profile.city,
  });

  return <ProfileContext.Provider value={{ details, setDetails }}>{children}</ProfileContext.Provider>;
}

export function useProfileDetails() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('useProfileDetails must be used inside ProfileProvider');
  return context;
}
