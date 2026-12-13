import { Platform } from 'react-native';

const webStack = (primary: string, hindWeight: string) =>
  Platform.OS === 'web'
    ? `${primary}, ${hindWeight}, "Noto Sans Devanagari", sans-serif`
    : primary;

/**
 * Stulo Typography System:
 * - Body & UI text: Inter (Stulo brand kit) with Hind/Noto Sans Devanagari fallback
 * - Display moments (headings, section titles, category labels, highlights): Outfit
 * - Hero festival banner (TECHFEST / TECHBASH!): Bowlby One
 */
export const Fonts = {
  // Inter — Body & UI text
  bodyRegular: webStack('Inter_400Regular', 'Hind_400Regular'),
  bodyMedium: webStack('Inter_500Medium', 'Hind_500Medium'),
  bodySemiBold: webStack('Inter_600SemiBold', 'Hind_600SemiBold'),
  bodyBold: webStack('Inter_700Bold', 'Hind_700Bold'),

  // Outfit — Display moments (headings, section titles, category labels, numbers)
  displayMedium: webStack('Outfit_500Medium', 'Hind_500Medium'),
  displaySemiBold: webStack('Outfit_600SemiBold', 'Hind_600SemiBold'),
  displayBold: webStack('Outfit_700Bold', 'Hind_700Bold'),
  displayExtraBold: webStack('Outfit_800ExtraBold', 'Hind_700Bold'),
  displayBlack: webStack('Outfit_900Black', 'Hind_700Bold'),

  // Bowlby One — Playful heavy festival banner
  banner:
    Platform.OS === 'web'
      ? 'BowlbyOne_400Regular, Outfit_800ExtraBold, Hind_700Bold, sans-serif'
      : 'BowlbyOne_400Regular',

  // Explicit Devanagari fallback
  hindi: webStack('Hind_400Regular', '"Noto Sans Devanagari"'),
} as const;
