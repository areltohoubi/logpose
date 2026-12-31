import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Chips } from "@/components/ui/Chips";
import { colors } from "@/theme";
import { ajouter, depuisISO, jourSemaine, moisVoisin } from "@/utils/date";

type P = {
  jour: string;
  onChange: (iso: string) => void;
  occupe: (iso: string) => boolean;
};
export function CalendarView({
  jour,
  onChange,
  occupe,
  initial = "semaine",
}: P & { initial?: string }) {
  const [mode, setMode] = useState(initial);
  const mois = mode === "mois";
  const premier = `${jour.slice(0, 7)}-01`;
  const reference = mois ? premier : jour;
  const debut = ajouter(reference, -jourSemaine(reference));
  const d = depuisISO(jour);
  const total = mois
    ? Math.ceil(
        (jourSemaine(premier) +
          new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()) /
          7,
      ) * 7
    : 7;
  const aller = (n: number) =>
    onChange(mois ? moisVoisin(jour, n) : ajouter(jour, 7 * n));
  return (
    <View style={{ gap: 8 }}>
      <Chips
        options={[
          ["semaine", "Semaine"],
          ["mois", "Mois"],
        ]}
        actifs={mode}
        onPress={setMode}
      />
      <View style={s.nav}>
        <Text
          accessibilityLabel="Précédent"
          style={s.fleche}
          onPress={() => aller(-1)}
        >
          ‹
        </Text>
        <Text style={s.titre}>
          {d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
        </Text>
        <Text
          accessibilityLabel="Suivant"
          style={s.fleche}
          onPress={() => aller(1)}
        >
          ›
        </Text>
      </View>
      <View style={s.grille}>
        {[..."LMMJVSD"].map((l, i) => (
          <Text key={i} style={s.entete}>
            {l}
          </Text>
        ))}
        {Array.from({ length: total }, (_, i) => {
          const iso = ajouter(debut, i);
          const actif = iso === jour;
          return (
            <Pressable
              key={iso}
              accessibilityLabel={iso}
              onPress={() => onChange(iso)}
              style={[s.case, actif && { backgroundColor: colors.primaire }]}
            >
              <Text
                style={{
                  color: actif
                    ? "#fff"
                    : mois && iso.slice(0, 7) !== jour.slice(0, 7)
                      ? colors.discret
                      : colors.texte,
                }}
              >
                {Number(iso.slice(8))}
              </Text>
              <View
                style={[
                  s.point,
                  occupe(iso) && {
                    backgroundColor: actif ? "#fff" : colors.accent,
                  },
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  fleche: { fontSize: 30, paddingHorizontal: 16, color: colors.primaire },
  titre: {
    fontWeight: "700",
    color: colors.texte,
    textTransform: "capitalize",
  },
  grille: { flexDirection: "row", flexWrap: "wrap" },
  entete: { width: "14.28%", textAlign: "center", color: colors.discret },
  case: {
    width: "14.28%",
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 10,
  },
  point: { width: 5, height: 5, borderRadius: 3, marginTop: 3 },
});
