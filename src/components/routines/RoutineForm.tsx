import { Header } from "@/components/layout/Header";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chips } from "@/components/ui/Chips";
import { DaySelector } from "@/components/ui/DaySelector";
import { Input } from "@/components/ui/Input";
import { Feuille } from "@/components/ui/Modal";
import { TimePicker } from "@/components/ui/TimePicker";
import { RoutineRepository } from "@/repositories/RoutineRepository";
import { programmerRappelsRoutine } from "@/services/notification.service";
import { colors } from "@/theme";
import type { Etape } from "@/types/routine.types";
import { erreur } from "@/utils/confirm";
import { ajouterMinutes, dureeEntre } from "@/utils/time";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { RoutineStep } from "./RoutineStep";

const vide = {
  name: "",
  type: "libre",
  start: "20:30",
  end_time: "06:30",
  days: "01234",
  reminder: 0,
};
const modeles: Record<
  string,
  { nom: string; f: Partial<typeof vide>; etapes: [string, number][] }
> = {
  libre: { nom: "Libre", f: {}, etapes: [] },
  sommeil: {
    nom: "Sommeil",
    f: { name: "Dormir", start: "22:30", days: "0123456", reminder: 1 },
    etapes: [],
  },
  meditation: {
    nom: "Méditation",
    f: { name: "Méditation au réveil", start: "06:35", days: "0123456" },
    etapes: [
      ["Respiration", 5],
      ["Méditation", 10],
    ],
  },
  repas: {
    nom: "Petit-déjeuner",
    f: { name: "Petit-déjeuner", start: "07:00" },
    etapes: [
      ["Préparer", 10],
      ["Manger", 20],
    ],
  },
};

export function RoutineForm({ id }: { id?: number }) {
  const db = useSQLiteContext();
  const [f, setF] = useState(vide);
  const [etapes, setEtapes] = useState<Etape[]>([]);
  const [edition, setEdition] = useState<(Etape & { i: number }) | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const maj = (v: Partial<typeof vide>) => setF((p) => ({ ...p, ...v }));
  const sommeil = f.type === "sommeil";
  const total = etapes.reduce((t, e) => t + Number(e.duration), 0);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      RoutineRepository.parId(db, id),
      RoutineRepository.etapes(db, id),
    ])
      .then(([r, liste]) => {
        if (!r) return;
        const { id: _, ...valeurs } = r;
        setF({ ...valeurs, end_time: valeurs.end_time || vide.end_time });
        setEtapes(liste);
      })
      .catch(() => erreur("Impossible de charger la routine."));
  }, [db, id]);

  const appliquer = (type: string) => {
    const m = modeles[type];
    setF({ ...vide, ...m.f, type });
    setEtapes(m.etapes.map(([name, d]) => ({ name, duration: String(d) })));
  };
  const validerEtape = () => {
    if (!edition) return;
    const { i, ...e } = edition;
    if (!e.name.trim() || !(Number(e.duration) > 0))
      return erreur("Donnez un nom et une durée à l’étape.");
    setEtapes(i < 0 ? [...etapes, e] : etapes.map((x, j) => (j === i ? e : x)));
    setEdition(null);
  };
  const retirer = () => {
    setEtapes(etapes.filter((_, j) => j !== edition?.i));
    setEdition(null);
  };
  const monter = () => {
    if (!edition) return;
    const liste = [...etapes];
    [liste[edition.i - 1], liste[edition.i]] = [
      liste[edition.i],
      liste[edition.i - 1],
    ];
    setEtapes(liste);
    setEdition(null);
  };

  const enregistrer = async () => {
    if (!f.name.trim()) return erreur("Saisissez un nom.");
    if (!f.days) return erreur("Choisissez au moins un jour.");
    if (sommeil && f.start === f.end_time)
      return erreur("Le réveil doit différer du coucher.");
    const data = {
      ...f,
      name: f.name.trim(),
      end_time: sommeil
        ? f.end_time
        : total
          ? ajouterMinutes(f.start, total)
          : "",
    };
    setEnvoi(true);
    let rid: number;
    try {
      rid = await RoutineRepository.complet(db, data, etapes, id);
    } catch {
      setEnvoi(false);
      return erreur("L’enregistrement a échoué.");
    }
    const ok = await programmerRappelsRoutine(rid, data).catch(() => false);
    if (!ok && data.reminder)
      Alert.alert(
        "Rappel non activé",
        "La routine est enregistrée, sans notification.",
      );
    router.back();
  };

  return (
    <Screen>
      <View style={s.ligne}>
        <Pressable
          accessibilityLabel="Retour"
          onPress={() => router.back()}
          style={s.retour}
        >
          <Ionicons name="chevron-back" size={20} color={colors.primaire} />
        </Pressable>
        <Text style={s.label}>ACTION RAPIDE</Text>
      </View>
      <Header
        titre={id ? "Modifier la routine" : "Créer une routine"}
        sousTitre="Regroupez de petites étapes en un rythme régulier."
      />
      {!id && (
        <Chips
          options={Object.entries(modeles).map(([k, m]) => [k, m.nom])}
          actifs={f.type}
          onPress={appliquer}
        />
      )}
      <Input
        label="Nom de la routine"
        value={f.name}
        onChangeText={(name) => maj({ name })}
        placeholder="Ex. Détente du soir"
      />
      <TimePicker
        label={sommeil ? "Heure du coucher" : "Heure de début"}
        value={f.start}
        onChange={(start) => maj({ start })}
      />
      {sommeil && (
        <TimePicker
          label="Heure du réveil"
          value={f.end_time}
          onChange={(end_time) => maj({ end_time })}
        />
      )}
      {sommeil && (
        <Text style={s.info}>
          Durée de sommeil : {dureeEntre(f.start, f.end_time)}
        </Text>
      )}
      <Text style={s.label}>Répéter le</Text>
      <DaySelector value={f.days} onChange={(days) => maj({ days })} />
      <Card>
        <Text style={s.titre}>Étapes de la routine</Text>
        {etapes.map((e, i) => (
          <RoutineStep
            key={i}
            etape={e}
            rang={i + 1}
            onPress={() => setEdition({ ...e, i })}
          />
        ))}
        <Text
          accessibilityRole="button"
          style={[s.label, { paddingVertical: 8 }]}
          onPress={() => setEdition({ name: "", duration: "5", i: -1 })}
        >
          ＋ Ajouter une étape
        </Text>
        {total > 0 && !sommeil && (
          <Text style={s.info}>
            {total} min, fin prévue à {ajouterMinutes(f.start, total)}
          </Text>
        )}
      </Card>
      <View style={[s.ligne, { justifyContent: "space-between" }]}>
        <Text style={s.label}>
          {sommeil ? "Rappels au coucher et au réveil" : "Me le rappeler"}
        </Text>
        <Switch
          accessibilityLabel="Rappel"
          value={!!f.reminder}
          onValueChange={(v) => maj({ reminder: Number(v) })}
          trackColor={{ true: colors.accent }}
        />
      </View>
      <Feuille visible={!!edition} onClose={() => setEdition(null)}>
        {edition && (
          <>
            <Input
              label="Nom de l’étape"
              value={edition.name}
              onChangeText={(name) => setEdition({ ...edition, name })}
            />
            <Input
              label="Durée (min)"
              value={edition.duration}
              keyboardType="number-pad"
              onChangeText={(duration) => setEdition({ ...edition, duration })}
            />
            <Button titre="Valider l’étape" onPress={validerEtape} />
            {edition.i > 0 && (
              <Button titre="Monter d’un rang" onPress={monter} />
            )}
            {edition.i >= 0 && (
              <Button titre="Retirer l’étape" onPress={retirer} />
            )}
          </>
        )}
      </Feuille>
      <Button
        titre={id ? "Enregistrer" : "Créer la routine"}
        onPress={() => {
          if (!envoi) enregistrer();
        }}
      />
    </Screen>
  );
}
const s = StyleSheet.create({
  ligne: { flexDirection: "row", alignItems: "center", gap: 12 },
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
  label: { color: colors.accent, fontWeight: "600", fontSize: 13 },
  titre: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.texte,
    marginBottom: 6,
  },
  info: { color: colors.discret, fontSize: 12 },
});
