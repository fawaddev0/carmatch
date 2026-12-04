import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';

type Field = 'name' | 'email' | 'province' | 'city' | 'address';
const fields: { key: Field; label: string }[] = [
  { key: 'name', label: 'Name' }, { key: 'email', label: 'Email' },
  { key: 'province', label: 'Province' }, { key: 'city', label: 'City' }, { key: 'address', label: 'Address' },
];

function AccountInput({ label, value, onChangeText, email }: { label: string; value: string; onChangeText: (value: string) => void; email: boolean }) {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;
  return <View>
    <Input accessibilityLabel={label} placeholder={floating ? '' : label} value={value} onChangeText={onChangeText} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} autoCapitalize={email ? 'none' : 'words'} keyboardType={email ? 'email-address' : 'default'} style={floating ? { paddingTop: spacing.lg, paddingBottom: spacing.xs } : undefined} />
    {floating ? <View pointerEvents="none" style={{ position: 'absolute', top: spacing.xs, left: spacing.md }}><Text variant="captionSm" style={{ color: colors.muted }}>{label}</Text></View> : null}
  </View>;
}

export default function AccountScreen() {
  const { session, resetDemoSession } = useDemoSession();
  const [initial] = useState(() => ({ name: session.identity?.fullName ?? '', email: session.identity?.email ?? '', province: session.contactDraft.province ?? '', city: session.contactDraft.otherCity || session.contactDraft.city || '', address: session.contactDraft.address }));
  const [values, setValues] = useState(initial);
  const [avatar, setAvatar] = useState<string>();
  const [photoError, setPhotoError] = useState('');
  const changed = fields.some(({ key }) => values[key] !== initial[key]);
  const [pillVisible, setPillVisible] = useState(false);
  const [pillAnimation] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const animation = Animated.timing(pillAnimation, { toValue: pillVisible && changed ? 1 : 0, duration: 220, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [pillAnimation, pillVisible, changed]);
  async function changeAvatar() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 });
      if (!result.canceled) { setAvatar(result.assets[0].uri); setPhotoError(''); }
    } catch { setPhotoError('Could not open your photo library. Please try again.'); }
  }
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: changed ? spacing.section + spacing.xl : spacing.lg, gap: spacing.lg }}>
        <Heading variant="displayXl">Account</Heading>
        <View style={{ alignItems: 'center', marginVertical: spacing.base }}><View>
          <Image source={avatar ? { uri: avatar } : require('../../../assets/images/mock-avatar.webp')} accessibilityLabel="Profile photo" contentFit="cover" style={{ width: 128, height: 128, borderRadius: radii.full, backgroundColor: colors.surfaceStrong }} />
          <Pressable accessibilityRole="button" accessibilityLabel="Change profile photo" onPress={changeAvatar} style={{ position: 'absolute', right: -spacing.xs, bottom: -spacing.xs, width: 40, height: 40, borderRadius: radii.full, backgroundColor: colors.ink, borderWidth: 2, borderColor: colors.canvas, alignItems: 'center', justifyContent: 'center' }}><Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={colors.onDark} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" accessible={false}><Path d="M4 7h3l2-3h6l2 3h3v13H4V7Z" /><Circle cx={12} cy={13} r={3} /></Svg></Pressable>
        </View></View>
        {photoError ? <Text accessibilityRole="alert" style={{ color: colors.primaryErrorText }}>{photoError}</Text> : null}
        {fields.map(({ key, label }) => <AccountInput key={key} label={label} value={values[key]} onChangeText={value => { setValues(current => ({ ...current, [key]: value })); setPillVisible(true); }} email={key === 'email'} />)}
        <Button variant="secondary" leading={<View pointerEvents="none" style={{ position: 'absolute', left: spacing.lg }}><Icon name="logout" /></View>} onPress={resetDemoSession}>Log out</Button>
      </ScrollView>
      <Animated.View pointerEvents={pillVisible && changed ? 'auto' : 'none'} accessibilityElementsHidden={!pillVisible || !changed} importantForAccessibility={pillVisible && changed ? 'auto' : 'no-hide-descendants'} style={{ opacity: pillAnimation, transform: [{ translateY: pillAnimation.interpolate({ inputRange: [0, 1], outputRange: [32, 0] }) }], position: 'absolute', bottom: spacing.base, alignSelf: 'center', flexDirection: 'row', gap: spacing.xs, padding: spacing.xs, borderRadius: radii.full, backgroundColor: colors.canvas, boxShadow: '0px 0px 12px rgba(0, 0, 0, 0.12)' }}><IconButton size={40} accessibilityLabel="Close changes" onPress={() => setPillVisible(false)}><Icon name="close" /></IconButton><IconButton size={40} variant="primary" accessibilityLabel="Save changes" onPress={() => {}}><Icon name="check" color={colors.onPrimary} /></IconButton></Animated.View>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
