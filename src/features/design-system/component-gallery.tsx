import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';
import { Button, TextLink } from '@/components/ui/bmw/button';
import { Spinner, Skeleton, Progress, StepIndicator } from '@/components/ui/bmw/feedback';
import { FormField, Input, TextArea } from '@/components/ui/bmw/input';
import { Card, Divider, Stack } from '@/components/ui/bmw/layout';
import { RadioGroup } from '@/components/ui/bmw/radio';
import { Select } from '@/components/ui/bmw/select';
import { SpecGrid, Table } from '@/components/ui/bmw/table';
import { Heading, Text } from '@/components/ui/bmw/text';

const options = [{ label: 'Buyer', value: 'buyer' }, { label: 'Seller', value: 'seller' }];
export function ComponentGallery() {
  const [selection, setSelection] = useState('');
  const [input, setInput] = useState('');
  return <ScrollView style={{ flex: 1, backgroundColor: colors.canvas }} contentContainerStyle={{ padding: spacing.lg }}><Stack space="lg" style={{ maxWidth: 800, width: '100%', alignSelf: 'center' }}>
    <Heading>Design system</Heading><Text>BMW typography uses the system font until licensed font files are available.</Text>
    <Heading variant="titleLg">Actions</Heading><Button onPress={() => {}}>Primary button</Button><Button variant="outline" onPress={() => {}}>Outline button</Button><Button disabled>Disabled button</Button><Button loading>Loading</Button><TextLink href="/">Home</TextLink><Divider />
    <Heading variant="titleLg">Cards</Heading><Card><Text variant="titleMd" style={{ color: colors.onDark }}>Feature card</Text><Text>Card content follows the design guide.</Text></Card><Card variant="outlined"><Text>Outlined card</Text></Card>
    <Heading variant="titleLg">Inputs</Heading><FormField label="Name"><Input accessibilityLabel="Name" value={input} onChangeText={setInput} placeholder="Enter your name" /></FormField><FormField label="Notes"><TextArea accessibilityLabel="Notes" placeholder="Enter notes" /></FormField><FormField label="Example error" error="Enter a value."><Input accessibilityLabel="Example error" invalid /></FormField>
    <Heading variant="titleLg">Choices</Heading><RadioGroup label="Role" value={selection} options={options} onChange={setSelection} /><FormField label="Role"><Select label="Role" placeholder="Select a role" value={selection} options={options} onChange={setSelection} /></FormField>
    <Heading variant="titleLg">Feedback</Heading><Spinner /><Skeleton /><Progress label="Progress" value={50} /><StepIndicator step={1} total={2} />
    <Heading variant="titleLg">Tables</Heading><Table columns={['Model', 'Power']} rows={[["Model A", "300 hp"], ["Model B", "400 hp"]]} /><SpecGrid items={[{ label: 'Power', value: '300 hp' }, { label: 'Range', value: '400 km' }]} /><View style={{ height: spacing.xl }} />
  </Stack></ScrollView>;
}
