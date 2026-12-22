// Every colour, font and size used in the app lives here, so the look can be changed in one place.

export const colors = {
  bg: '#080C14',
  surface: '#0F1624',
  surfaceHigh: '#172033',
  border: '#222D45',
  text: '#F4F7FB',
  textMuted: '#8D99B0',
  // Padel-ball lime: the main accent
  lime: '#C8FF2E',
  limeSoft: 'rgba(200, 255, 46, 0.14)',
  onLime: '#0A0E17',
  // Used when a tournament is nearly full
  warn: '#FF9F43',
  // The "LIVE" dot and tag on matches being played right now
  live: '#FF5252',
  // Greyed-out look for features that are not available yet
  locked: '#6B7791',
};

// Barlow Condensed is loaded in src/app/_layout.tsx
export const fonts = {
  displayItalic: 'BarlowCondensed_800ExtraBold_Italic',
  bold: 'BarlowCondensed_700Bold',
  semiBold: 'BarlowCondensed_600SemiBold',
};

export const radius = {
  card: 20,
  button: 14,
  pill: 999,
};

export const layout = {
  maxWidth: 1120,
  // Screen widths where the layout changes
  tabletFrom: 640,
  desktopFrom: 1024,
};
