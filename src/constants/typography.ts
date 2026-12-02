import type { TextStyle } from 'react-native';
export const webFontFamily = 'Figtree, -apple-system, system-ui, Roboto, "Helvetica Neue", sans-serif';
const family = { fontFamily: 'Figtree' };
export const typography = {
  displayXl: { fontSize: 28, fontWeight: '700', lineHeight: 40.04, letterSpacing: 0 },
  displayLg: { fontSize: 22, fontWeight: '500', lineHeight: 25.96, letterSpacing: -0.44 },
  displayMd: { fontSize: 21, fontWeight: '700', lineHeight: 30.03, letterSpacing: 0 },
  displaySm: { fontSize: 20, fontWeight: '600', lineHeight: 24, letterSpacing: -0.18 },
  titleMd: { fontSize: 16, fontWeight: '600', lineHeight: 20, letterSpacing: 0 },
  titleSm: { fontSize: 16, fontWeight: '500', lineHeight: 20, letterSpacing: 0 },
  ratingDisplay: { fontSize: 64, fontWeight: '700', lineHeight: 70.4, letterSpacing: -1 },
  bodyMd: { fontSize: 16, fontWeight: '400', lineHeight: 24, letterSpacing: 0 },
  bodySm: { fontSize: 14, fontWeight: '400', lineHeight: 20.02, letterSpacing: 0 },
  caption: { fontSize: 14, fontWeight: '500', lineHeight: 18.06, letterSpacing: 0 },
  captionSm: { fontSize: 13, fontWeight: '400', lineHeight: 15.99, letterSpacing: 0 },
  badge: { fontSize: 11, fontWeight: '600', lineHeight: 12.98, letterSpacing: 0 },
  microLabel: { fontSize: 12, fontWeight: '700', lineHeight: 15.96, letterSpacing: 0 },
  uppercaseTag: { fontSize: 8, fontWeight: '700', lineHeight: 10, letterSpacing: 0.32, textTransform: 'uppercase' },
  buttonMd: { fontSize: 16, fontWeight: '500', lineHeight: 20, letterSpacing: 0 },
  buttonSm: { fontSize: 14, fontWeight: '500', lineHeight: 18.06, letterSpacing: 0 },
  link: { fontSize: 14, fontWeight: '400', lineHeight: 20.02, letterSpacing: 0 },
  navLink: { fontSize: 16, fontWeight: '600', lineHeight: 20, letterSpacing: 0 },
} as const satisfies Record<string, TextStyle>;
export const systemFont = family;
export type TypographyVariant = keyof typeof typography;
