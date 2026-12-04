import { Platform } from 'react-native';

/** Airbnb reference values, in React Native logical units. */
export const colors = {
  primary: '#ff385c', primaryActive: '#e00b41', primaryDisabled: '#ffd1da',
  primaryErrorText: '#c13515', primaryErrorTextHover: '#b32505', luxe: '#460479', plus: '#92174d',
  ink: '#222222', body: '#3f3f3f', muted: '#6a6a6a', mutedSoft: '#929292',
  hairline: '#dddddd', hairlineSoft: '#ebebeb', borderStrong: '#c1c1c1',
  canvas: '#ffffff', surfaceSoft: '#f7f7f7', surfaceCard: '#ffffff', surfaceStrong: '#f2f2f2',
  statusSuccess: '#166534', statusSuccessSurface: '#dcfce7',
  statusWarning: '#854d0e', statusWarningSurface: '#fef9c3',
  statusError: '#991b1b', statusErrorSurface: '#fee2e2',
  onPrimary: '#ffffff', onDark: '#ffffff', legalLink: '#428bff', starRating: '#222222', scrim: '#000000',
} as const;
export const spacing = { xxs: 2, xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, xxl: 48, section: 64 } as const;
export const radii = { none: 0, xs: 4, sm: 8, md: 14, lg: 20, xl: 32, full: 9999 } as const;
export const metrics = { buttonHeight: 48, buttonHorizontalPadding: 24, inputHeight: 56, inputHorizontalPadding: 12, inputVerticalPadding: 14, searchHeight: 64, searchOrb: 48, iconSmall: 32, iconLarge: 40, touchTarget: 48, cardPadding: 24, dividerWidth: 1, focusWidth: 2, progressHeight: 4, scrimOpacity: 0.5 } as const;
export const breakpoints = { medium: 744, large: 1128, wide: 1440 } as const;
export const elevation = Platform.select({ web: { boxShadow: '0 0 0 1px rgba(0,0,0,0.02), 0 2px 6px rgba(0,0,0,0.04), 0 4px 8px rgba(0,0,0,0.1)' }, default: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 } })!;
