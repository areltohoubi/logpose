import { useEffect, useState } from "react";
import { Vibration } from "react-native";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Text } from "@/components/ui/Text";
import { RoutineLogRepository } from "@/repositories/RoutineLogRepository";
import { toISO } from "@/utils/date";
import type { Etape } from "@/types/routine.types";

export function RoutineSession({
  id,
  nom,
  etapes,
}: {
  id: number;
  nom: string;
  etapes: Etape[];
}) {
  const db = useSQLiteContext();
  const duree = (i: number) => Number(etapes[i]?.duration ?? 0) * 60;
  const [index, setIndex] = useState(0);
  const [reste, setReste] = useState(duree(0));
  const [fin, setFin] = useState<number | null>(null); // échéance : reste juste après une mise en arrière-plan
  const [termine, setTermine] = useState(false);

  useEffect(() => {
    if (!fin) return;
    const t = setInterval(() => {
      const r = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      setReste(r);
      if (!r) {
        setFin(null);
        Vibration.vibrate();
      }
    }, 500);
    return () => clearInterval(t);
  }, [fin]);

  const aller = (i: number) => {
    setIndex(i);
    setReste(duree(i));
    setFin(fin ? Date.now() + duree(i) * 1000 : null);
  };
  const terminer = async () => {
    setFin(null);
    await RoutineLogRepository.terminer(db, id, toISO());
    setTermine(true);
  };

  if (termine)
    return (
      <Screen>
        <Header titre="Bravo !" sousTitre={`${nom} est terminée.`} />
        <Button titre="Fermer" onPress={() => router.back()} />
      </Screen>
    );
  if (!etapes.length)
    return (
      <Screen retour>
        <Header titre={nom} sousTitre="Cette routine n’a pas d’étapes." />
        <Button titre="Marquer comme terminée" onPress={terminer} />
      </Screen>
    );
  const dernier = index === etapes.length - 1;
  return (
    <Screen retour>
      <Header
        titre={etapes[index].name}
        sousTitre={`${nom} : étape ${index + 1} sur ${etapes.length}`}
      />
      <Text style={{ fontSize: 64, fontWeight: "800", textAlign: "center" }}>
        {Math.floor(reste / 60)}:{String(reste % 60).padStart(2, "0")}
      </Text>
      <ProgressBar valeur={1 - reste / duree(index)} />
      {reste > 0 && (
        <Button
          titre={fin ? "Pause" : "Démarrer"}
          onPress={() => setFin(fin ? null : Date.now() + reste * 1000)}
        />
      )}
      <Button
        titre={dernier ? "Terminer la routine" : "Étape suivante"}
        onPress={() => (dernier ? terminer() : aller(index + 1))}
      />
      {index > 0 && (
        <Button titre="Étape précédente" onPress={() => aller(index - 1)} />
      )}
    </Screen>
  );
}
