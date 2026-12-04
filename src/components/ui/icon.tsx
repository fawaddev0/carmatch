import { Platform } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { colors } from '@/constants/design-tokens';
export type IconName = 'eye' | 'eyeOff' | 'search' | 'close' | 'arrowLeft' | 'plus' | 'moreVertical' | 'edit' | 'trash' | 'check' | 'logout';
export function Icon({ name, color = colors.ink, size = 20 }: { name: IconName; color?: string; size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" accessible={Platform.OS === 'web' ? undefined : false} aria-hidden>
    {name === 'logout' ? <Path d="M10 17v3H4V4h6v3m3 1 4 4-4 4m4-4H8" /> : name === 'check' ? <Path d="M5 12l5 5L19 7" /> : name === 'edit' ? <Path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4L16.5 3.5Z" /> : name === 'trash' ? <><Path d="M4 7h16M10 11v6m4-6v6M5 7l1 13h12l1-13M9 7V4h6v3" /></> : name === 'moreVertical' ? <><Circle cx="12" cy="5" r="1" fill={color} /><Circle cx="12" cy="12" r="1" fill={color} /><Circle cx="12" cy="19" r="1" fill={color} /></> : name === 'arrowLeft' ? <><Path d="M19 12H5m7-7-7 7 7 7" /></> : name === 'plus' ? <><Line x1="12" y1="5" x2="12" y2="19" /><Line x1="5" y1="12" x2="19" y2="12" /></> : name === 'close' ? <><Line x1="18" y1="6" x2="6" y2="18" /><Line x1="6" y1="6" x2="18" y2="18" /></> : name === 'search' ? <><Circle cx="11" cy="11" r="7" /><Line x1="16" y1="16" x2="21" y2="21" /></> : <><Path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><Circle cx="12" cy="12" r="3" />{name === 'eyeOff' ? <Line x1="3" y1="3" x2="21" y2="21" /> : null}</>}
  </Svg>;
}
