import { useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export type SelectOption = { value: string; label: string };
export type SelectProps = { label: string; value: string; placeholder: string; options: readonly SelectOption[]; disabled?: boolean; invalid?: boolean; onChange: (value: string) => void };
export function Select({ label, value, placeholder, options, disabled, invalid, onChange }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const insets = useSafeAreaInsets();
  const trigger = useRef<ComponentRef<typeof Pressable>>(null);
  function close() {
    setOpen(false);
    setTimeout(() => { const node = findNodeHandle(trigger.current); if (node) AccessibilityInfo.setAccessibilityFocus(node); }, 300);
  }
  const selected = options.find(item => item.value === value);
  return <>
    <Pressable ref={trigger} accessibilityRole="button" accessibilityLabel={label} accessibilityValue={{ text: selected?.label ?? placeholder }} accessibilityState={{ disabled, expanded: open }} disabled={disabled} onPress={() => setOpen(true)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={({ pressed }) => ({ minHeight: metrics.inputHeight, paddingHorizontal: metrics.inputHorizontalPadding, backgroundColor: disabled ? colors.surfaceSoft : colors.surfaceCard, borderRadius: radii.sm, borderWidth: 2, borderColor: invalid ? colors.primaryErrorText : focused ? colors.ink : colors.hairline, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', opacity: pressed ? 0.85 : 1, outlineWidth: focused && invalid ? 2 : 0, outlineColor: colors.ink, outlineOffset: 2 })}><Text style={{ color: selected ? colors.ink : colors.muted }}>{selected?.label ?? placeholder}</Text><Text style={{ color: colors.ink }}>⌄</Text></Pressable>
    <Modal visible={open} transparent animationType="none" onRequestClose={close} accessibilityViewIsModal>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close options" style={{ flex: 1 }} />
        <View style={{ backgroundColor: colors.surfaceCard, maxHeight: '70%', borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, padding: spacing.lg, paddingBottom: Math.max(spacing.lg, insets.bottom), borderWidth: 1, borderColor: colors.hairline }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text variant="titleSm" style={{ color: colors.ink }}>{label}</Text><Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close options" style={{ padding: spacing.md }}><Text style={{ color: colors.ink }}>×</Text></Pressable></View>
          <ScrollView keyboardShouldPersistTaps="handled">{options.map(option => <Pressable key={option.value} accessibilityRole="radio" accessibilityState={{ checked: option.value === value }} onPress={() => { onChange(option.value); close(); }} style={{ minHeight: metrics.inputHeight, justifyContent: 'center', borderBottomWidth: 1, borderColor: colors.hairline }}><Text style={{ color: colors.ink }}>{option.label}{option.value === value ? ' ✓' : ''}</Text></Pressable>)}</ScrollView>
        </View>
      </View>
    </Modal>
  </>;
}
