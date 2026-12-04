import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, elevation, metrics, radii, spacing } from '@/constants/design-tokens';
import { InventoryCarCard } from './inventory-car-card';
import type { InventoryCar } from './mock-data';
type Props = { cars: InventoryCar[]; query: string; onQueryChange: (value: string) => void; hasInventory: boolean; onAdd: () => void; onEdit: (car: InventoryCar) => void; onDelete: (car: InventoryCar) => void };
export function SellerInventoryScreen({ cars, query, onQueryChange, hasInventory, onAdd, onEdit, onDelete }: Props) {
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}><FlatList numColumns={2} columnWrapperStyle={{ marginHorizontal: -spacing.sm }} data={cars} keyExtractor={car => car.id} contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg, gap: spacing.lg }} keyboardShouldPersistTaps="handled" ListHeaderComponent={<Stack space="lg"><View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}><Heading variant="displayXl" style={{ flexShrink: 1 }}>Inventory</Heading><IconButton accessibilityLabel="Add car" size={32} variant="primary" onPress={onAdd}><Icon name="plus" color={colors.onPrimary} /></IconButton></View><View style={{ ...elevation, borderRadius: radii.full }}><Input containerStyle={{ minHeight: metrics.searchHeight, borderRadius: radii.full, paddingHorizontal: spacing.sm }} accessibilityLabel="Search inventory" placeholder="Search inventory" autoCapitalize="none" autoCorrect={false} returnKeyType="search" value={query} onChangeText={onQueryChange} leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear inventory search" onPress={() => onQueryChange('')}><Icon name="close" /></IconButton> : null} /></View></Stack>} ListEmptyComponent={<Text>{hasInventory && query.trim() ? 'No cars match your search.' : 'No cars in your inventory yet.'}</Text>} renderItem={({ item }) => <View style={{ width: '50%', paddingHorizontal: spacing.sm }}><InventoryCarCard car={item} onEdit={onEdit} onDelete={onDelete} /></View>} /></SafeAreaView>;
}
