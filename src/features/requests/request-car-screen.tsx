import { useState } from 'react';
import { router } from 'expo-router';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { FormField, Input } from '@/components/ui/input';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { buyerRequestKey, useRequests } from './request-context';

const fields = ['make', 'model', 'variant', 'year', 'transmission', 'fuelType', 'price'] as const;
type Field = typeof fields[number];
const labels: Record<Field, string> = { make: 'Make', model: 'Model', variant: 'Variant', year: 'Year', transmission: 'Transmission', fuelType: 'Fuel type', price: 'Maximum budget (PKR)' };
const initial: Record<Field, string> = { make: '', model: '', variant: '', year: '', transmission: '', fuelType: '', price: '' };

export default function RequestCarScreen() {
  const { session } = useDemoSession();
  const { addRequest } = useRequests();
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState(initial);
  const [color, setColor] = useState('');
  const [colorOpen, setColorOpen] = useState(false);
  const [error, setError] = useState('');

  function submit() {
    const buyerId = buyerRequestKey(session.identity);
    const price = Number(values.price.trim().replace(/,/g, ''));
    if (!buyerId || fields.some(field => !values[field].trim()) || !color) { setError('Complete all fields.'); return; }
    if (!/^\d{4}$/.test(values.year.trim()) || !Number.isFinite(price) || price <= 0) { setError('Enter a four-digit year and a valid budget.'); return; }
    addRequest({ id: `request-${Date.now()}-${Math.random().toString(36).slice(2)}`, buyer_id: buyerId, make: values.make.trim(), model: values.model.trim(), variant: values.variant.trim(), year: Number(values.year.trim()), transmission: values.transmission.trim(), fuel_type: values.fuelType.trim(), budget: price, color, is_urgent: false, posted_at: new Date().toISOString() });
    setValues(initial); setColor(''); setError('');
    router.navigate('/home');
  }

  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg }}>
      <Stack space="lg">
        <Heading variant="displayXl">Request a car</Heading>
        <Text>Tell sellers what you are looking for.</Text>
        {fields.map(field => <FormField key={field} label={labels[field]}><Input accessibilityLabel={labels[field]} value={values[field]} onChangeText={value => setValues(previous => ({ ...previous, [field]: value }))} keyboardType={field === 'year' || field === 'price' ? 'numeric' : 'default'} /></FormField>)}
        <FormField label="Color"><Pressable accessibilityRole="button" accessibilityLabel="Color" accessibilityValue={{ text: color || 'Select color' }} onPress={() => setColorOpen(true)} style={{ minHeight: 56, borderWidth: 2, borderColor: colors.hairline, borderRadius: radii.sm, paddingHorizontal: spacing.md, justifyContent: 'center' }}><Text style={{ color: color ? colors.ink : colors.muted }}>{color || 'Select color'}</Text></Pressable></FormField>
        {error ? <Text accessibilityRole="alert" style={{ color: colors.primaryErrorText }}>{error}</Text> : null}
        <Button onPress={submit}>Post request</Button>
      </Stack>
    </ScrollView>
    <Modal visible={colorOpen} transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={() => setColorOpen(false)}><View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}><Pressable accessibilityRole="button" accessibilityLabel="Close color options" style={{ flex: 1 }} onPress={() => setColorOpen(false)} /><View style={{ backgroundColor: colors.canvas, borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, padding: spacing.lg, paddingBottom: Math.max(insets.bottom, spacing.lg) }}><Heading variant="displaySm">Choose color</Heading>{['Black', 'White', 'Silver'].map(option => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: option === color }} onPress={() => { setColor(option); setColorOpen(false); }} style={{ minHeight: 56, justifyContent: 'center', borderBottomWidth: 1, borderColor: colors.hairline }}><Text>{option}</Text></Pressable>)}</View></View></Modal>
  </SafeAreaView>;
}
