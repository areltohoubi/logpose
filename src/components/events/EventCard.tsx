import { Image, Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "@/components/ui/Text";
import { categories } from "@/constants/categories";
import { illustrations } from "@/constants/illustrations";
import { formatDuree, minutesEntre } from "@/utils/time";
import { colors } from "@/theme";
import type { Element } from "@/hooks/useEvents";

const icones = {
  Routine: "sync-outline",
  Concentration: "locate-outline",
  Personnel: "restaurant-outline",
  Travail: "briefcase-outline",
  Santé: "barbell-outline",
} as const;

export function EventCard({
  item,
  enCours,
}: {
  item: Element;
  enCours?: boolean;
}) {
  const couleur = categories[item.categorie] ?? colors.accent;
  const image = illustrations[item.categorie];
  return (
    <View style={s.ligne}>
      <Text style={s.heure}>{item.heure}</Text>
      <View style={s.axe}>
        <View style={s.trait} />
        <View style={[s.point, { backgroundColor: couleur }]} />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push(item.href)}
        style={[s.carte, enCours && { borderColor: colors.accent }]}
      >
        {image && <Image source={image} resizeMode="contain" style={s.image} />}
        <View style={[s.barre, { backgroundColor: couleur }]} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={s.titre}>{item.titre}</Text>
          <Text style={s.petit}>
            <Ionicons
              name={
                icones[item.categorie as keyof typeof icones] ??
                "ellipse-outline"
              }
              size={12}
            />{" "}
            {item.categorie}
          </Text>
        </View>
        {!!item.fin && (
          <Text style={s.duree}>
            {formatDuree(minutesEntre(item.heure, item.fin))}
          </Text>
        )}
        <Ionicons name="chevron-forward" size={18} color={colors.texte} />
      </Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  ligne: { flexDirection: "row", alignItems: "center", gap: 6 },
  heure: { width: 40, fontSize: 12, fontWeight: "600", color: colors.discret },
  axe: {
    width: 14,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  trait: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: colors.bord,
  },
  point: { width: 9, height: 9, borderRadius: 5 },
  carte: {
    flex: 1,
    minHeight: 58,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 3,
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.bord,
    backgroundColor: colors.carte,
  },
  image: {
    position: "absolute",
    right: 60,
    top: 0,
    bottom: 0,
    width: 105,
    height: 58,
  },
  barre: { width: 4, alignSelf: "stretch", borderRadius: 2 },
  titre: { fontWeight: "700" },
  petit: { fontSize: 11 },
  duree: { fontSize: 13, fontWeight: "700" },
});
