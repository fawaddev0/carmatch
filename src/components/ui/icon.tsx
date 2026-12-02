import { Platform } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { colors } from '@/constants/design-tokens';
export type IconName = 'eye' | 'eyeOff' | 'search' | 'close';
export function Icon({ name, color = colors.ink, size = 20 }: { name: IconName; color?: string; size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" accessible={Platform.OS === 'web' ? undefined : false} aria-hidden>
    {name === 'close' ? <><Line x1="18" y1="6" x2="6" y2="18" /><Line x1="6" y1="6" x2="18" y2="18" /></> : name === 'search' ? <><Circle cx="11" cy="11" r="7" /><Line x1="16" y1="16" x2="21" y2="21" /></> : <><Path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><Circle cx="12" cy="12" r="3" />{name === 'eyeOff' ? <Line x1="3" y1="3" x2="21" y2="21" /> : null}</>}
  </Svg>;
}
