/**
 * Design tokens ported from the PawArcadia v2 mockups (PawArcadia MVP Design/PawArcadia v2.dc.html).
 * Palette: warm green accent, blue secondary, pink for the Social tab. Baloo 2 for headings, Nunito
 * Sans for body text — matches the rounded, friendly pet-care visual language of the mockups.
 */

export const NeutralScale = {
  100: '#f7f9f8',
  200: '#eef1ef',
  300: '#dbe2de',
  400: '#b8c4bd',
  500: '#93a29a',
  600: '#708177',
  700: '#52605a',
  800: '#34403b',
  900: '#1c2622',
} as const;

export const AccentScale = {
  100: '#e5f6ec',
  200: '#c3ecd4',
  300: '#93dab0',
  400: '#5cc189',
  500: '#2fa06c',
  600: '#22855a',
  700: '#196b48',
  800: '#124f36',
  900: '#0b3323',
} as const;

export const Accent2Scale = {
  100: '#e6f1fb',
  200: '#c3e0f5',
  300: '#93c8ea',
  400: '#5ea9db',
  500: '#3b8dc7',
  600: '#2c72a6',
  700: '#1f5983',
  800: '#16415f',
  900: '#0e2b3d',
} as const;

export const PinkScale = {
  100: '#fdeaf3',
  200: '#f9cbe1',
  300: '#f3a1c8',
  400: '#ea6fa8',
  500: '#d94b8c',
  600: '#b93672',
  700: '#93285a',
  800: '#6c1d42',
  900: '#451329',
} as const;

export const Colors = {
  light: {
    text: NeutralScale[900],
    textSecondary: 'rgba(28, 38, 34, 0.7)',
    textMuted: 'rgba(28, 38, 34, 0.55)',
    textFaint: 'rgba(28, 38, 34, 0.45)',
    background: '#f7f9f8',
    surface: '#eef3f0',
    backgroundElement: '#eef3f0',
    backgroundSelected: NeutralScale[300],
    divider: 'rgba(28, 38, 34, 0.16)',
    card: '#f7f9f8',
    accent: AccentScale[500],
    accentOn: '#ffffff',
    accent2: Accent2Scale[500],
    pink: PinkScale[500],
    neutral: NeutralScale,
    accentScale: AccentScale,
    accent2Scale: Accent2Scale,
    pinkScale: PinkScale,
  },
  dark: {
    text: NeutralScale[200],
    textSecondary: 'rgba(238, 243, 240, 0.72)',
    textMuted: 'rgba(238, 243, 240, 0.55)',
    textFaint: 'rgba(238, 243, 240, 0.4)',
    background: '#142019',
    surface: '#1f2f27',
    backgroundElement: '#1f2f27',
    backgroundSelected: '#28392f',
    divider: 'rgba(238, 243, 240, 0.3)',
    card: '#1f2f27',
    accent: AccentScale[400],
    accentOn: '#0b3323',
    accent2: Accent2Scale[400],
    pink: PinkScale[400],
    neutral: NeutralScale,
    accentScale: AccentScale,
    accent2Scale: Accent2Scale,
    pinkScale: PinkScale,
  },
} as const;

type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];

/** Only the flat color keys (excludes the nested scale objects like `accentScale`). */
export type ThemeColor = StringKeys<typeof Colors.light> & StringKeys<typeof Colors.dark>;
export type Theme = typeof Colors.light;

export const Fonts = {
  headingSemiBold: 'Baloo2_600SemiBold',
  headingBold: 'Baloo2_700Bold',
  headingExtraBold: 'Baloo2_800ExtraBold',
  body: 'NunitoSans_400Regular',
  bodyMedium: 'NunitoSans_500Medium',
  bodySemiBold: 'NunitoSans_600SemiBold',
  bodyBold: 'NunitoSans_700Bold',
  bodyExtraBold: 'NunitoSans_800ExtraBold',
} as const;

export const FontAssets = {
  Baloo2_600SemiBold: require('@expo-google-fonts/baloo-2/600SemiBold/Baloo2_600SemiBold.ttf'),
  Baloo2_700Bold: require('@expo-google-fonts/baloo-2/700Bold/Baloo2_700Bold.ttf'),
  Baloo2_800ExtraBold: require('@expo-google-fonts/baloo-2/800ExtraBold/Baloo2_800ExtraBold.ttf'),
  NunitoSans_400Regular: require('@expo-google-fonts/nunito-sans/400Regular/NunitoSans_400Regular.ttf'),
  NunitoSans_500Medium: require('@expo-google-fonts/nunito-sans/500Medium/NunitoSans_500Medium.ttf'),
  NunitoSans_600SemiBold: require('@expo-google-fonts/nunito-sans/600SemiBold/NunitoSans_600SemiBold.ttf'),
  NunitoSans_700Bold: require('@expo-google-fonts/nunito-sans/700Bold/NunitoSans_700Bold.ttf'),
  NunitoSans_800ExtraBold: require('@expo-google-fonts/nunito-sans/800ExtraBold/NunitoSans_800ExtraBold.ttf'),
} as const;

export const Spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

export const Shadow = {
  sm: {
    shadowColor: '#1c2622',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  md: {
    shadowColor: '#1c2622',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  lg: {
    shadowColor: '#1c2622',
    shadowOpacity: 0.16,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
} as const;

export const MaxContentWidth = 480;
