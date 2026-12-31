import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Champ, Select } from "@/components/ui/Select";
import { DaySelector } from "@/components/ui/DaySelector";
import { Feuille } from "@/components/ui/Modal";
import { CalendarView } from "@/components/calendar/CalendarView";
import { HabitRepository } from "@/repositories/HabitRepository";
import {
  annulerRappels,
  programmerRappels,
} from "@/services/notification.service";
import { confirmerSuppression, erreur } from "@/utils/confirm";
import { dateLongue, toISO } from "@/utils/date";
import { colors } from "@/theme";

const durees: [string, string][] = [
  "5",
  "10",
  "15",
  "20",
  "30",
  "45",
  "60",
  "90",
].map((v) => [v, `${v} min`]);
const moments: [string, string][] = [
  "Peu importe",
  "Matin",
  "Après-midi",
  "Soir",
].map((v) => [v, v]);
const rappels: [string, string][] = [
  ["", "Aucun"],
  ["07:00", "07:00"],
  ["08:00", "08:00"],
  ["12:00", "12:00"],
  ["18:00", "18:00"],
  ["21:00", "21:00"],
];

export function HabitForm({ id }: { id?: number }) {
  const db = useSQLiteContext();
  const [f, setF] = useState({
    name: "",
    duration: "20",
    moment: "Peu importe",
    start_date: toISO(),
    days: "01234",
    reminder: "",
  });
  const [calendrier, setCalendrier] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const maj = (v: Partial<typeof f>) => setF((p) => ({ ...p, ...v }));

  useEffect(() => {
    if (!id) return;
    HabitRepository.parId(db, id)
      .then(
        (h) =>
          h &&
          setF({
            name: h.name,
            duration: String(h.duration),
            moment: h.moment,
            start_date: h.start_date || toISO(),
            days: h.days,
            reminder: h.reminder,
          }),
      )
      .catch(() => erreur("Impossible de charger l’habitude."));
  }, [db, id]);

  const enregistrer = async () => {
    if (!f.name.trim()) return erreur("Saisissez un nom.");
    if (!f.days) return erreur("Choisissez au moins un jour.");
    setEnvoi(true);
    let hid: number;
    try {
      hid = await HabitRepository.enregistrer(
        db,
        { ...f, name: f.name.trim(), duration: Number(f.duration) },
        id,
      );
    } catch {
      setEnvoi(false);
      return erreur("L’enregistrement a échoué.");
    }
    // L'habitude est enregistrée même si le rappel échoue
    const ok = await programmerRappels(
      hid,
      f.name.trim(),
      f.days,
      f.reminder,
    ).catch(() => false);
    if (!ok && f.reminder)
      Alert.alert(
        "Rappel non activé",
        "L’habitude est enregistrée, sans notification.",
      );
    router.back();
  };
  const supprimer = () =>
    confirmerSuppression(async () => {
      await annulerRappels(id!).catch(() => {});
      await HabitRepository.supprimer(db, id!);
      router.back();
    });

  return (
    <Screen>
      <View style={s.haut}>
        <Pressable
          accessibilityLabel="Retour"
          onPress={() => router.back()}
          style={s.retour}
        >
          <Ionicons name="chevron-back" size={20} color={colors.primaire} />
        </Pressable>
        <Text style={s.sur}>ACTION RAPIDE</Text>
      </View>
      <Header
        titre={id ? "Modifier l’habitude" : "Créer une habitude"}
        sousTitre="Prenez un peu de temps pour ce qui compte."
      />
      <Input
        label="Nom de l’habitude"
        value={f.name}
        onChangeText={(name) => maj({ name })}
        placeholder="Ex. Marche du soir"
      />
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Select
          label="Durée"
          icone="time-outline"
          value={f.duration}
          options={durees}
          onChange={(duration) => maj({ duration })}
        />
        <Select
          label="Moment de la journée"
          value={f.moment}
          options={moments}
          onChange={(moment) => maj({ moment })}
        />
      </View>
      <View style={{ flexDirection: "row" }}>
        <Champ
          label="Date de début"
          icone="calendar-outline"
          texte={dateLongue(f.start_date)}
          onPress={() => setCalendrier(true)}
        />
      </View>
      <Text style={s.label}>Répéter le</Text>
      <DaySelector value={f.days} onChange={(days) => maj({ days })} />
      <View style={{ flexDirection: "row" }}>
        <Select
          label="Rappel"
          value={f.reminder}
          options={rappels}
          onChange={(reminder) => maj({ reminder })}
        />
      </View>
      {id && <Button titre="Supprimer" onPress={supprimer} />}
      <Button
        titre={id ? "Enregistrer" : "Créer l’habitude"}
        onPress={() => {
          if (!envoi) enregistrer();
        }}
      />
      <Feuille visible={calendrier} onClose={() => setCalendrier(false)}>
        <CalendarView
          initial="mois"
          jour={f.start_date}
          onChange={(start_date) => maj({ start_date })}
          occupe={() => false}
        />
        <Button titre="Valider la date" onPress={() => setCalendrier(false)} />
      </Feuille>
    </Screen>
  );
}
const s = StyleSheet.create({
  haut: { flexDirection: "row", alignItems: "center", gap: 12 },
  retour: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.bord,
    backgroundColor: colors.carte,
    alignItems: "center",
    justifyContent: "center",
  },
  sur: {
    color: colors.accent,
    fontWeight: "700",
    fontSize: 11,
    letterSpacing: 1,
  },
  label: {
    color: colors.accent,
    fontWeight: "600",
    fontSize: 12,
    marginBottom: -8,
  },
});
