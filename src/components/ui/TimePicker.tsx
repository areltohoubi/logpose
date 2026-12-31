import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Champ } from './Select';
import { Feuille } from './Modal';
import { Button } from './Button';
import { colors } from '@/theme';

const liste = (n: number, pas = 1) => Array.from({ length: n / pas }, (_, i) => String(i * pas).padStart(2, '0'));

export function TimePicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [ouvert, setOuvert] = useState(false);
  const [h, m] = value.split(':');
  const colonne = (valeurs: string[], actif: string, choisir: (v: string) => void) => (
    <ScrollView style={{ flex: 1, height: 220 }}>
      {valeurs.map(v => <Text key={v} onPress={() => choisir(v)} style={{ textAlign: 'center', padding: 12, fontSize: 18, borderRadius: 10, color: colors.texte, backgroundColor: v === actif ? colors.vertPale : undefined }}>{v}</Text>)}
    </ScrollView>
  );
  return (
    <View style={{ flexDirection: 'row' }}>
      <Champ label={label} texte={value} icone="time-outline" onPress={() => setOuvert(true)} />
      <Feuille visible={ouvert} onClose={() => setOuvert(false)}>
        <View style={{ flexDirection: 'row' }}>{colonne(liste(24), h, v => onChange(`${v}:${m}`))}{colonne(liste(60, 5), m, v => onChange(`${h}:${v}`))}</View>
        <Button titre={`Valider ${value}`} onPress={() => setOuvert(false)} />
      </Feuille>
    </View>
  );
}
