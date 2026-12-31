import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Feuille } from './Modal';
import { colors, radius } from '@/theme';

type Icone = keyof typeof Ionicons.glyphMap;
export function Champ({ label, texte, icone, onPress }: { label: string; texte: string; icone: Icone; onPress: () => void }) {
  return (
    <View style={{ flex: 1, gap: 8 }}>
      <Text style={s.label}>{label}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label} : ${texte}`} onPress={onPress} style={s.boite}>
        <Text style={{ color: colors.texte }}>{texte}</Text><Ionicons name={icone} size={18} color={colors.accent} />
      </Pressable>
    </View>
  );
}

export function Select({ label, value, options, onChange, icone = 'chevron-down' }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void; icone?: Icone }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <>
      <Champ label={label} icone={icone} texte={options.find(o => o[0] === value)?.[1] ?? value} onPress={() => setOuvert(true)} />
      <Feuille visible={ouvert} onClose={() => setOuvert(false)}>
        {options.map(([v, l]) => <Text key={v} onPress={() => { onChange(v); setOuvert(false); }} style={[s.option, v === value && { backgroundColor: colors.vertPale }]}>{l}</Text>)}
      </Feuille>
    </>
  );
}
const s = StyleSheet.create({
  label: { color: colors.accent, fontWeight: '600', fontSize: 12 },
  boite: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.carte, borderWidth: 1, borderColor: colors.bord, borderRadius: radius.m, padding: 14 },
  option: { padding: 14, borderRadius: radius.m, color: colors.texte },
});
