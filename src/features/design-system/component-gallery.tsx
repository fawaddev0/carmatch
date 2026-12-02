import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, elevation, metrics, radii, spacing } from '@/constants/design-tokens';
import { Button, IconButton, TextLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { typography, type TypographyVariant } from '@/constants/typography';
import { Spinner, Skeleton, Progress, StepIndicator } from '@/components/ui/feedback';
import { FormField, Input, TextArea } from '@/components/ui/input';
import { Card, Divider, Stack } from '@/components/ui/layout';
import { RadioGroup } from '@/components/ui/radio';
import { Select } from '@/components/ui/select';
import { SpecGrid, Table } from '@/components/ui/table';
import { Heading, Text } from '@/components/ui/text';

const options = [{ label: 'Buyer', value: 'buyer' }, { label: 'Seller', value: 'seller' }];
export function ComponentGallery() {
  const [selection, setSelection] = useState('');
  const [input, setInput] = useState('');
  return <ScrollView style={{ flex: 1, backgroundColor: colors.canvas }} contentContainerStyle={{ padding: spacing.lg }}><Stack space="lg" style={{ maxWidth: 800, width: '100%', alignSelf: 'center' }}>
    <Heading>Design system</Heading><Text>CarMatch uses Figtree, with system fonts as a fallback.</Text>
    <Heading variant="displaySm">Palette and typography</Heading>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>{(['primary', 'ink', 'body', 'muted', 'hairline', 'surfaceSoft'] as const).map(name => <View key={name} style={{ padding: spacing.sm, borderRadius: radii.sm, backgroundColor: colors[name], borderWidth: 1, borderColor: colors.hairline }}><Text variant="captionSm" style={{ color: name === 'primary' || name === 'ink' || name === 'body' ? colors.onPrimary : colors.ink }}>{name}</Text></View>)}</View>
    {(Object.keys(typography) as TypographyVariant[]).map(variant => <Text key={variant} variant={variant}>{variant}: CarMatch</Text>)}
    <Heading variant="displaySm">Spacing and radii</Heading><View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>{Object.entries(radii).map(([name, radius]) => <View key={name} style={{ padding: spacing.md, borderRadius: radius, backgroundColor: colors.surfaceStrong }}><Text variant="captionSm">{name}</Text></View>)}</View><Text>Spacing: {Object.values(spacing).join(', ')}</Text>
    <Heading variant="displaySm">Actions</Heading><Button onPress={() => {}}>Primary button</Button><Button variant="secondary" onPress={() => {}}>Outline button</Button><Button variant="tertiary">Tertiary button</Button><Button variant="pill">Pill button</Button><Button disabled>Disabled button</Button><Button loading>Loading</Button><Stack horizontal><IconButton accessibilityLabel="Search"><Icon name="search" /></IconButton><IconButton accessibilityLabel="Close" size={40}><Icon name="close" /></IconButton><IconButton accessibilityLabel="Back"><Icon name="arrowLeft" /></IconButton><IconButton accessibilityLabel="Add" size={48} variant="primary"><Icon name="plus" color={colors.onPrimary} /></IconButton></Stack><TextLink href="/">Home</TextLink><Divider />
    <Heading variant="displaySm">Cards</Heading><Card><Text variant="titleMd" style={{ color: colors.ink }}>Feature card</Text><Text>Card content follows the design guide.</Text></Card><Card variant="outlined"><Text>Outlined card</Text></Card>
    <Heading variant="displaySm">Inputs</Heading><FormField label="Name"><Input accessibilityLabel="Name" value={input} onChangeText={setInput} placeholder="Enter your name" /></FormField><FormField label="Notes"><TextArea accessibilityLabel="Notes" placeholder="Enter notes" /></FormField><FormField label="Example error" error="Enter a value."><Input accessibilityLabel="Example error" invalid /></FormField>
    <FormField label="Disabled"><Input accessibilityLabel="Disabled" editable={false} value="CarMatch" /></FormField><View style={{ ...elevation, borderRadius: radii.full }}><Input containerStyle={{ minHeight: metrics.searchHeight, borderRadius: radii.full }} accessibilityLabel="Search cars" placeholder="Search cars" leading={<Icon name="search" />} /></View>
    <Heading variant="displaySm">Choices</Heading><RadioGroup label="Role" value={selection} options={options} onChange={setSelection} /><FormField label="Role"><Select label="Role" placeholder="Select a role" value={selection} options={options} onChange={setSelection} /></FormField>
    <Heading variant="displaySm">Feedback</Heading><Spinner /><Skeleton /><Progress label="Progress" value={50} /><StepIndicator step={1} total={2} />
    <Heading variant="displaySm">Tables</Heading><Table columns={['Model', 'Power']} rows={[["Model A", "300 hp"], ["Model B", "400 hp"]]} /><SpecGrid items={[{ label: 'Power', value: '300 hp' }, { label: 'Range', value: '400 km' }]} /><SpecGrid columns={2} items={[{ label: 'Make', value: 'Toyota' }, { label: 'Model', value: 'Corolla' }]} /><View style={{ height: spacing.xxl }} />
  </Stack></ScrollView>;
}
