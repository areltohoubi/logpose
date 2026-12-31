import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, space } from '@/theme';

export function Button({ titre, onPress }: { titre: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.btn, pressed && { opacity: 0.8 }]}><Text style={s.txt}>{titre}</Text></Pressable>;
}
const s = StyleSheet.create({
  btn: { backgroundColor: colors.primaire, borderRadius: radius.m, padding: space.l, alignItems: 'center' },
  txt: { color: '#fff', fontWeight: '600' },
});
