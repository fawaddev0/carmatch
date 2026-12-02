import { useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, Modal, Pressable, ScrollView, View } from 'react-native';
import { colors, metrics, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export type SelectOption = { value: string; label: string };
export type SelectProps = { label: string; value: string; placeholder: string; options: readonly SelectOption[]; disabled?: boolean; invalid?: boolean; onChange: (value: string) => void };
export function Select({ label, value, placeholder, options, disabled, invalid, onChange }: SelectProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<ComponentRef<typeof Pressable>>(null);
  function close() {
    setOpen(false);
    setTimeout(() => { const node = findNodeHandle(trigger.current); if (node) AccessibilityInfo.setAccessibilityFocus(node); }, 300);
  }
  const selected = options.find(item => item.value === value);
  return <>
    <Pressable ref={trigger} accessibilityRole="button" accessibilityLabel={label} accessibilityValue={{ text: selected?.label ?? placeholder }} accessibilityState={{ disabled, expanded: open }} disabled={disabled} onPress={() => setOpen(true)} style={({ pressed }) => ({ minHeight: metrics.controlHeight, paddingHorizontal: spacing.md, backgroundColor: colors.surfaceCard, borderWidth: 1, borderColor: invalid ? colors.onDark : colors.hairline, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', opacity: disabled ? 0.5 : pressed ? 0.75 : 1 })}><Text style={{ color: selected ? colors.onDark : colors.muted }}>{selected?.label ?? placeholder}</Text><Text style={{ color: colors.onDark }}>⌄</Text></Pressable>
    <Modal visible={open} transparent animationType="none" onRequestClose={close} accessibilityViewIsModal>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#000000bb' }}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close options" style={{ flex: 1 }} />
        <View style={{ backgroundColor: colors.surfaceCard, maxHeight: '70%', padding: spacing.lg, borderWidth: 1, borderColor: colors.hairline }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text variant="titleSm" style={{ color: colors.onDark }}>{label}</Text><Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close options" style={{ padding: spacing.sm }}><Text style={{ color: colors.onDark }}>×</Text></Pressable></View>
          <ScrollView keyboardShouldPersistTaps="handled">{options.map(option => <Pressable key={option.value} accessibilityRole="radio" accessibilityState={{ checked: option.value === value }} onPress={() => { onChange(option.value); close(); }} style={{ minHeight: metrics.controlHeight, justifyContent: 'center', borderBottomWidth: 1, borderColor: colors.hairline }}><Text style={{ color: colors.onDark }}>{option.label}{option.value === value ? ' ✓' : ''}</Text></Pressable>)}</ScrollView>
        </View>
      </View>
    </Modal>
  </>;
}
