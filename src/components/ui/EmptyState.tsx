import { Text } from 'react-native';
import { colors, space } from '@/theme';

export function EmptyState({ message }: { message: string }) {
  return <Text style={{ color: colors.discret, textAlign: 'center', padding: space.xl }}>{message}</Text>;
}
