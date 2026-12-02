import type { TextStyle } from 'react-native';

// BMW Type Next Latin files are not bundled. Omitting fontFamily uses the
// platform system fallback described in DESIGN.md until licensed files exist.
export const typography = {
  displayXl: { fontSize: 80, fontWeight: '700', lineHeight: 80, letterSpacing: 0 },
  displayLg: { fontSize: 56, fontWeight: '700', lineHeight: 58.8, letterSpacing: 0 },
  displayMd: { fontSize: 40, fontWeight: '700', lineHeight: 44, letterSpacing: 0 },
  displaySm: { fontSize: 32, fontWeight: '700', lineHeight: 36.8, letterSpacing: 0 },
  titleLg: { fontSize: 24, fontWeight: '700', lineHeight: 31.2, letterSpacing: 0 },
  titleMd: { fontSize: 20, fontWeight: '400', lineHeight: 28, letterSpacing: 0 },
  titleSm: { fontSize: 18, fontWeight: '400', lineHeight: 25.2, letterSpacing: 0 },
  label: { fontSize: 14, fontWeight: '700', lineHeight: 18.2, letterSpacing: 1.5 },
  bodyMd: { fontSize: 16, fontWeight: '300', lineHeight: 24, letterSpacing: 0 },
  bodySm: { fontSize: 14, fontWeight: '300', lineHeight: 21, letterSpacing: 0 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16.8, letterSpacing: 0.5 },
  button: { fontSize: 14, fontWeight: '700', lineHeight: 14, letterSpacing: 1.5 },
  navLink: { fontSize: 14, fontWeight: '400', lineHeight: 19.6, letterSpacing: 0.5 },
} as const satisfies Record<string, TextStyle>;
export type TypographyVariant = keyof typeof typography;
