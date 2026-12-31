import { Text } from "react-native";
import { router } from "expo-router";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useData } from "@/hooks/useData";
import { HabitRepository } from "@/repositories/HabitRepository";
import { colors } from "@/theme";

// Toutes les habitudes enregistrées, même hors de leurs jours
export function ToutesLesHabitudes() {
  const habits = useData(HabitRepository.tous)[0] ?? [];
  if (!habits.length)
    return <EmptyState message="Aucune habitude enregistrée." />;
  return (
    <>
      {habits.map((h) => (
        <Card key={h.id}>
          <Text
            onPress={() => router.push(`/habits/edit/${h.id}`)}
            style={{ fontWeight: "700", color: colors.texte }}
          >
            {h.name}
          </Text>
          <Text style={{ color: colors.discret }}>
            {h.duration} min, {h.moment.toLowerCase()} :{" "}
            {["lun", "mar", "mer", "jeu", "ven", "sam", "dim"]
              .filter((_, i) => h.days.includes(String(i)))
              .join(", ")}
          </Text>
        </Card>
      ))}
    </>
  );
}
