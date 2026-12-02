/** Values from DESIGN.md. Dimensions are React Native logical units. */
export const colors = {
  primary: '#ffffff', ink: '#ffffff', body: '#bbbbbb', bodyStrong: '#e6e6e6',
  muted: '#7e7e7e', hairline: '#3c3c3c', hairlineStrong: '#262626',
  canvas: '#000000', surfaceCard: '#1a1a1a', surfaceElevated: '#262626',
  surfaceSoft: '#0d0d0d', onPrimary: '#000000', onDark: '#ffffff',
  mBlueLight: '#0066b1', mBlueDark: '#1c69d4', mRed: '#e22718',
  bmwBlue: '#1c69d4', electricBlue: '#0653b6', headerOrange: '#a64800', offerOrange: '#ff5b00', carbonGray: '#2b2b2b',
  warning: '#f4b400', success: '#0fa336',
} as const;

export const spacing = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 40, xxl: 64, section: 96 } as const;
export const radii = { none: 0, xs: 2, sm: 4, md: 6, full: 9999 } as const;
export const metrics = { controlHeight: 48, iconButtonSize: 48, buttonHorizontalPadding: 32, inputHorizontalPadding: 16, inputVerticalPadding: 12, cardPadding: 24, dividerWidth: 1, stripeHeight: 4 } as const;
