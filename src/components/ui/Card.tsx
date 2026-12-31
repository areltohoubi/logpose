import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, space } from '@/theme';

export function Card({ style, ...p }: ViewProps) { return <View style={[s.card, style]} {...p} />; }
const s = StyleSheet.create({ card: { backgroundColor: colors.carte, borderRadius: radius.l, borderWidth: 1, borderColor: colors.bord, padding: space.l } });
