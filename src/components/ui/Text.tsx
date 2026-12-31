import { Text as Natif, TextProps } from 'react-native';
import { colors } from '@/theme';
export function Text({ style, ...p }: TextProps) { return <Natif style={[{ color: colors.texte }, style]} {...p} />; }
