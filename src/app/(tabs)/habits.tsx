import { router } from "expo-router";
import { Text } from "@/components/ui/Text";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { HabitList } from "@/components/habits/HabitList";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { useHabits } from "@/hooks/useHabits";
import { useRoutines } from "@/hooks/useRoutines";
import { ToutesLesHabitudes } from "@/components/habits/HabitCard";

export default function Habitudes() {
  const { habits, basculer, taux } = useHabits();
  const routines = useRoutines();
  return (
    <Screen>
      <Header titre="Habitudes" sousTitre="La régularité mène loin." />
      <Card style={{ gap: 8 }}>
        <Text>Progression du jour : {Math.round(taux * 100)} %</Text>
        <ProgressBar valeur={taux} />
      </Card>
      <HabitList habits={habits} onToggle={basculer} />
      <Button
        titre="Créer une habitude"
        onPress={() => router.push("/habits/create")}
      />
      <Header titre="Toutes mes habitudes" />
      <ToutesLesHabitudes />
      <Header titre="Routines" />
      {routines.map((r) => (
        <Button
          key={r.id}
          titre={`${r.name}, ${r.start}`}
          onPress={() => router.push(`/routines/${r.id}`)}
        />
      ))}
      <Button
        titre="Créer une routine"
        onPress={() => router.push("/routines/create")}
      />
    </Screen>
  );
}
