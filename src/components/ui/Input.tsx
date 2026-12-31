import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors, radius, space } from '@/theme';

export function Input({ label, ...p }: TextInputProps & { label: string }) {
  return <View style={{ gap: space.s }}><Text style={s.label}>{label}</Text><TextInput accessibilityLabel={label} placeholderTextColor={colors.discret} style={s.input} {...p} /></View>;
}
const s = StyleSheet.create({
  label: { color: colors.accent, fontWeight: '600', fontSize: 12 },
  input: { backgroundColor: colors.carte, borderWidth: 1, borderColor: colors.bord, borderRadius: radius.m, padding: space.m, color: colors.texte },
});
