import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { useSemaine } from "@/hooks/useStatistics";
import { depuisISO } from "@/utils/date";
import { colors } from "@/theme";

const court = (iso: string) =>
  depuisISO(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });

export function WeeklyChart() {
  const [decalage, setDecalage] = useState(0);
  const { valeurs, lundi, dimanche } = useSemaine(decalage);
  const max = Math.max(...valeurs);
  const meilleur = max ? valeurs.lastIndexOf(max) : -1;
  return (
    <Card style={s.carte}>
      <Text style={s.titre}>Habitudes réalisées</Text>
      <View style={s.nav}>
        <Text
          accessibilityRole="button"
          accessibilityLabel="Semaine précédente"
          style={s.fleche}
          onPress={() => setDecalage(decalage - 1)}
        >
          ‹
        </Text>
        <Text style={s.periode}>
          {court(lundi)} – {court(dimanche)}
        </Text>
        <Text
          accessibilityRole="button"
          accessibilityLabel="Semaine suivante"
          style={[s.fleche, !decalage && { opacity: 0.25 }]}
          onPress={() => setDecalage(Math.min(0, decalage + 1))}
        >
          ›
        </Text>
      </View>
      <View style={s.graphe}>
        {valeurs.map((v, i) => (
          <View
            key={i}
            accessible
            accessibilityLabel={`${["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"][i]} : ${v}`}
            style={s.colonne}
          >
            <Text style={s.petit}>{v}</Text>
            <View
              style={[
                s.barre,
                {
                  height: 6 + (max ? (v / max) * 70 : 0),
                  backgroundColor:
                    i === meilleur ? colors.primaire : colors.accent,
                  opacity: i === meilleur ? 1 : 0.65,
                },
              ]}
            />
            <Text style={s.petit}>{"LMMJVSD"[i]}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}
const s = StyleSheet.create({
  carte: { backgroundColor: colors.sable, borderWidth: 0, gap: 8 },
  titre: { fontWeight: "700" },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fleche: { fontSize: 24, paddingHorizontal: 12 },
  periode: { fontSize: 12, color: colors.discret },
  graphe: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 120,
  },
  colonne: { flex: 1, alignItems: "center", gap: 4 },
  barre: { width: 16, borderRadius: 8 },
  petit: { fontSize: 11, color: colors.discret },
});
