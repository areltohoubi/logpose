import { Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/layout/Screen";
import { Text } from "@/components/ui/Text";
import { Repere, Section } from "@/components/ui/Badge";
import { OverviewCard } from "@/components/home/OverviewCard";
import { DaySchedule } from "@/components/calendar/DaySchedule";
import { HabitList } from "@/components/habits/HabitList";
import { useEvents } from "@/hooks/useEvents";
import { useHabits } from "@/hooks/useHabits";
import { useMaintenant } from "@/hooks/useCalendar";
import { SettingsRepository } from "@/repositories/SettingsRepository";
import { rappelsActifs } from "@/services/notification.service";
import { dateLongue, toISO } from "@/utils/date";
import { formatDuree, minutesEntre } from "@/utils/time";
import { colors } from "@/theme";

export default function Accueil() {
  const maintenant = useMaintenant();
  const events = useEvents(toISO());
  const { habits, basculer, faites } = useHabits();
  const prenom = SettingsRepository.lire("prenom", "").trim();
  const h = Number(maintenant.slice(0, 2));
  const salut =
    h >= 5 && h < 12
      ? "Bonjour"
      : h >= 12 && h < 18
        ? "Bon après-midi"
        : "Bonsoir";
  const minutes = events.reduce(
    (t, e) => t + (e.fin ? minutesEntre(e.heure, e.fin) : 0),
    0,
  );
  return (
    <Screen>
      <View style={s.entete}>
        <View style={{ flex: 1 }}>
          <Text style={s.surtitre}>{dateLongue().toUpperCase()}</Text>
          <Text accessibilityRole="header" style={s.salut}>
            {salut}
            {prenom ? ", " : ""}
            <Text style={[s.salut, s.prenom]}>{prenom}</Text>
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Notifications"
          style={s.rond}
          onPress={() => router.push("/settings/notifications")}
        >
          <Ionicons
            name="notifications-outline"
            size={20}
            color={colors.texte}
          />
          {rappelsActifs() && <View style={s.pastille} />}
        </Pressable>
        <Pressable
          accessibilityLabel="Profil et réglages"
          style={[s.rond, { backgroundColor: colors.vertPale }]}
          onPress={() => router.push("/settings")}
        >
          {prenom ? (
            <Text style={s.initiale}>{prenom[0].toUpperCase()}</Text>
          ) : (
            <Ionicons name="person-outline" size={20} color={colors.accent} />
          )}
          <View
            style={[
              s.pastille,
              { top: undefined, bottom: 0, right: 0, width: 10, height: 10 },
            ]}
          />
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Repere />
        <Text style={[s.surtitre, { color: colors.texte }]}>
          RÉSUMÉ DU JOUR
        </Text>
      </View>
      <View style={{ flexDirection: "row", gap: 10, marginTop: -8 }}>
        <OverviewCard
          fonce
          icone="calendar-outline"
          valeur={String(events.length).padStart(2, "0")}
          titre="Événements prévus"
          detail={`${formatDuree(minutes)} planifiées`}
          onPress={() => router.push("/calendar")}
        />
        <OverviewCard
          icone="checkmark-circle-outline"
          valeur={`${faites} / ${habits.length}`}
          titre="Habitudes faites"
          detail={
            habits.length && faites === habits.length
              ? "Tout est fait, bravo"
              : "Continuez ainsi"
          }
          onPress={() => router.push("/habits")}
        />
      </View>
      <Section
        titre="Programme du jour"
        badge={`${events.length} prévu${events.length > 1 ? "s" : ""}`}
      />
      <DaySchedule events={events} maintenant={maintenant} />
      <Text
        accessibilityRole="button"
        style={s.ajouter}
        onPress={() => router.push("/events/create")}
      >
        ＋ Ajouter un événement
      </Text>
      <Section
        titre="Habitudes du jour"
        badge={`${faites} / ${habits.length}`}
      />
      <HabitList habits={habits} onToggle={basculer} />
    </Screen>
  );
}
const s = StyleSheet.create({
  entete: { flexDirection: "row", alignItems: "center", gap: 8 },
  surtitre: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    color: colors.discret,
  },
  prenom: { color: colors.accent, textDecorationLine: "underline" },
  salut: { fontSize: 24, fontWeight: "800" },
  rond: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.bord,
    backgroundColor: colors.carte,
    alignItems: "center",
    justifyContent: "center",
  },
  pastille: {
    position: "absolute",
    top: 8,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  initiale: { fontWeight: "800", color: colors.primaire },
  ajouter: { color: colors.accent, fontWeight: "700", textAlign: "center" },
});
