import { View } from 'react-native';
import { colors } from '@/theme';

export function ProgressBar({ valeur }: { valeur: number }) {
  return <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.bord, overflow: 'hidden' }}><View style={{ height: 8, width: `${Math.round(valeur * 100)}%`, backgroundColor: colors.accent }} /></View>;
}
