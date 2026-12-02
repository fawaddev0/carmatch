import { useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { FormField, Input } from '@/components/ui/input';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { sellerInventoryKey, useInventory } from './inventory-context';

const fields = ['make', 'model', 'variant', 'year', 'transmission', 'fuelType', 'price'] as const;
type Field = typeof fields[number];
const labels: Record<Field, string> = { make: 'Make', model: 'Model', variant: 'Variant', year: 'Year', transmission: 'Transmission', fuelType: 'Fuel type', price: 'Price (PKR)' };
const initial: Record<Field, string> = { make: '', model: '', variant: '', year: '', transmission: '', fuelType: '', price: '' };
export default function AddInventoryScreen() {
  const { session } = useDemoSession();
  const { addCar } = useInventory();
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState(initial);
  const [images, setImages] = useState<string[]>([]);
  const [color, setColor] = useState('');
  const [colorOpen, setColorOpen] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (saveTimer.current) clearTimeout(saveTimer.current); }, []);
  const back = () => router.canGoBack() ? router.back() : router.replace('/inventory');
  async function pickImages() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, quality: 0.8 });
      if (!result.canceled) setImages(previous => [...previous, ...result.assets.map(asset => asset.uri)]);
    } catch { setError('Could not open your photo library. Please try again.'); }
  }
  function save() {
    if (saving || saveTimer.current) return;
    const sellerId = sellerInventoryKey(session.identity);
    const year = Number(values.year.trim());
    const price = Number(values.price.trim().replace(/,/g, ''));
    if (!sellerId || fields.some(field => !values[field].trim()) || !color || !images.length) { setError('Complete all fields and add at least one photo.'); return; }
    if (!/^\d{4}$/.test(values.year.trim()) || !Number.isFinite(price) || price <= 0) { setError('Enter a four-digit year and a valid price.'); return; }
    const make = values.make.trim(), model = values.model.trim(), variant = values.variant.trim();
    setError('');
    setSaving(true);
    saveTimer.current = setTimeout(() => {
      addCar({ id: `inventory-${Date.now()}-${Math.random().toString(36).slice(2)}`, sellerId, title: `${year} ${make} ${model} ${variant}`, make, model, variant, year, transmission: values.transmission.trim(), fuelType: values.fuelType.trim(), color, price, images: images.map(uri => ({ uri })) });
      saveTimer.current = null;
      back();
    }, 3000);
  }
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.hairlineSoft, backgroundColor: colors.canvas }}><View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: spacing.base, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}><IconButton accessibilityLabel="Back" onPress={back}><Icon name="arrowLeft" /></IconButton><Heading variant="displaySm">Add Car In Inventory</Heading></View></View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg }}><Stack space="lg">
      {images.length ? <View style={{ height: 240 }}><Image source={{ uri: images[0] }} accessibilityLabel="Selected photo 1" contentFit="cover" style={{ width: '100%', height: '100%', borderRadius: radii.md }} /><IconButton size={24} accessibilityLabel="Remove photo 1" onPress={() => setImages(previous => previous.slice(1))} style={{ position: 'absolute', top: 0, right: 0 }}><Icon name="close" size={12} /></IconButton></View> : <View style={{ minHeight: 240, justifyContent: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: colors.borderStrong, borderRadius: radii.md, padding: spacing.lg, alignItems: 'center', gap: spacing.md }}><Svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" accessible={false}><Path d="M7 18a5 5 0 0 1-.4-10 6 6 0 0 1 11.6 1.2A4.5 4.5 0 0 1 18 18M12 20V10m-4 4 4-4 4 4" /></Svg><View style={{ alignItems: 'center', gap: spacing.xs }}><Text variant="titleSm" style={{ color: colors.ink, textAlign: 'center' }}>Choose photos to upload</Text><Text variant="captionSm" style={{ color: colors.muted, textAlign: 'center' }}>Select photos from your library</Text></View><Button variant="secondary" size="sm" onPress={pickImages}>Browse photos</Button></View>}
      {images.length ? <><ScrollView horizontal showsHorizontalScrollIndicator><View style={{ flexDirection: 'row', gap: spacing.sm }}>{images.slice(1).map((uri, index) => <View key={`${uri}-${index}`}><Image source={{ uri }} accessibilityLabel={`Selected photo ${index + 2}`} contentFit="cover" style={{ width: 100, height: 100, borderRadius: radii.md }} /><IconButton size={24} accessibilityLabel={`Remove photo ${index + 2}`} onPress={() => setImages(previous => previous.filter((_, i) => i !== index + 1))} style={{ position: 'absolute', top: 0, right: 0 }}><Icon name="close" size={12} /></IconButton></View>)}</View></ScrollView><Button variant="secondary" onPress={pickImages}>Add more photos</Button></> : null}
      {fields.map(field => <FormField key={field} label={labels[field]}><Input accessibilityLabel={labels[field]} value={values[field]} onChangeText={value => setValues(previous => ({ ...previous, [field]: value }))} keyboardType={field === 'year' || field === 'price' ? 'numeric' : 'default'} /></FormField>)}
      <FormField label="Color"><Pressable accessibilityRole="button" accessibilityLabel="Color" accessibilityValue={{ text: color || 'Select color' }} onPress={() => setColorOpen(true)} style={{ minHeight: 56, borderWidth: 2, borderColor: colors.hairline, borderRadius: radii.sm, paddingHorizontal: spacing.md, justifyContent: 'center' }}><Text style={{ color: color ? colors.ink : colors.muted }}>{color || 'Select color'}</Text></Pressable></FormField>
      {error ? <Text accessibilityRole="alert" style={{ color: colors.primaryErrorText }}>{error}</Text> : null}
      <Button loading={saving} onPress={save}>Save</Button>
    </Stack></ScrollView>
    <Modal visible={colorOpen} transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={() => setColorOpen(false)}><View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}><Pressable accessibilityRole="button" accessibilityLabel="Close color options" style={{ flex: 1 }} onPress={() => setColorOpen(false)} /><View style={{ backgroundColor: colors.canvas, borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, padding: spacing.lg, paddingBottom: Math.max(insets.bottom, spacing.lg) }}><Heading variant="displaySm">Choose color</Heading>{['Black', 'White', 'Silver'].map(option => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: option === color }} onPress={() => { setColor(option); setColorOpen(false); }} style={{ minHeight: 56, justifyContent: 'center', borderBottomWidth: 1, borderColor: colors.hairline }}><Text>{option}</Text></Pressable>)}</View></View></Modal>
  </SafeAreaView>;
}
