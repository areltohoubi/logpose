import { StyleSheet, View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Text } from "@/components/ui/Text";
import { WeeklyChart } from "@/components/statistics/WeeklyChart";
import { StatisticsCard } from "@/components/statistics/StatisticsCard";
import { useEvents } from "@/hooks/useEvents";
import { useHabits } from "@/hooks/useHabits";
import { toISO } from "@/utils/date";
import { formatDuree, minutesEntre } from "@/utils/time";
import { colors } from "@/theme";

export default function Statistiques() {
  const agenda = useEvents(toISO());
  const { habits, faites, taux } = useHabits();
  const minutes = agenda.reduce(
    (t, e) => t + (e.fin ? minutesEntre(e.heure, e.fin) : 0),
    0,
  );
  const message = !habits.length
    ? "Aucune habitude prévue aujourd’hui."
    : taux === 1
      ? "Bravo, tout est fait !"
      : taux >= 0.5
        ? "Les petits pas font les belles journées."
        : "Commencez par une petite action.";
  return (
    <Screen>
      <View>
        <Text style={s.surtitre}>VOTRE PRODUCTIVITÉ</Text>
        <Header
          titre="Statistiques"
          sousTitre="Voyez comme les petites actions s’additionnent."
        />
      </View>
      <Text style={s.section}>Progression du jour</Text>
      <Card style={s.progression}>
        <View style={s.ligne}>
          <Text style={s.libelle}>
            Habitudes : {faites} sur {habits.length}
          </Text>
          <Text style={s.taux}>{Math.round(taux * 100)} %</Text>
        </View>
        <ProgressBar valeur={taux} />
        <Text style={s.libelle}>{message}</Text>
      </Card>
      <Text style={s.section}>Rythme de la semaine</Text>
      <WeeklyChart />
      <Text style={s.section}>Aujourd’hui en chiffres</Text>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <StatisticsCard
          valeur={String(agenda.length).padStart(2, "0")}
          libelle="Événements prévus"
        />
        <StatisticsCard
          valeur={formatDuree(minutes)}
          libelle="Temps planifié"
        />
      </View>
    </Screen>
  );
}
const s = StyleSheet.create({
  surtitre: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    color: colors.accent,
    marginBottom: 4,
  },
  section: { fontSize: 20, fontWeight: "800", marginBottom: -6 },
  progression: { backgroundColor: colors.vertPale, borderWidth: 0, gap: 10 },
  ligne: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  libelle: { fontSize: 13, color: colors.accent, fontWeight: "600" },
  taux: { fontSize: 28, fontWeight: "800", color: colors.primaire },
});
