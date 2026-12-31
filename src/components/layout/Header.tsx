import { colors } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

export function Header({
  titre,
  sousTitre,
}: {
  titre: string;
  sousTitre?: string;
}) {
  return (
    <View>
      <Text accessibilityRole="header" style={s.titre}>
        {titre}
      </Text>
      {sousTitre && <Text style={s.sous}>{sousTitre}</Text>}
    </View>
  );
}
const s = StyleSheet.create({
  titre: { fontSize: 28, fontWeight: "800", color: colors.texte },
  sous: { color: colors.discret, marginTop: 4 }, 
});
