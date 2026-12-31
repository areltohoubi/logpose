import { Pressable, Text, View } from 'react-native';
import { colors } from '@/theme';

const noms = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

// Sélection multiple : value contient les jours cochés, ex. "024"
export function DaySelector({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const basculer = (d: string) => onChange(value.includes(d) ? value.replace(d, '') : [...value, d].sort().join(''));
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {noms.map((nom, i) => {
        const actif = value.includes(String(i));
        return (
          <Pressable key={nom} accessibilityRole="checkbox" accessibilityLabel={nom} accessibilityState={{ checked: actif }} onPress={() => basculer(String(i))} style={{ flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 10, backgroundColor: actif ? colors.vertPale : colors.sable }}>
            <Text style={{ fontWeight: '700', color: actif ? colors.primaire : colors.discret }}>{nom[0]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
