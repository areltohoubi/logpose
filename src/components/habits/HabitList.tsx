import { Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { EmptyState } from "@/components/ui/EmptyState";
import { Text } from "@/components/ui/Text";
import { colors } from "@/theme";
import type { Habitude } from "@/types/habit.types";

const icone = (nom: string) =>
  /lec|lire/i.test(nom)
    ? "book-outline"
    : /exercice|sport|gym/i.test(nom)
      ? "barbell-outline"
      : /appren|étud/i.test(nom)
        ? "school-outline"
        : /médit/i.test(nom)
          ? "leaf-outline"
          : "sparkles-outline";

export function HabitList({
  habits,
  onToggle,
}: {
  habits: Habitude[];
  onToggle: (h: Habitude) => void;
}) {
  if (!habits.length)
    return <EmptyState message="Aucune habitude prévue aujourd’hui." />;
  return (
    <View style={{ gap: 8 }}>
      {habits.map((h, i) => (
        <View key={h.id} style={s.ligne}>
          <Pressable
            style={s.infos}
            onPress={() => router.push(`/habits/edit/${h.id}`)}
          >
            <View
              style={[
                s.icone,
                { backgroundColor: i % 2 ? colors.sable : colors.vertPale },
              ]}
            >
              <Ionicons name={icone(h.name)} size={18} color={colors.accent} />
            </View>
            <Text style={{ flex: 1, fontWeight: "600" }}>{h.name}</Text>
            <Text style={{ fontSize: 12, color: colors.discret }}>
              {h.duration} min
            </Text>
          </Pressable>
          <Pressable
            hitSlop={8}
            accessibilityRole="checkbox"
            accessibilityLabel={h.name}
            accessibilityState={{ checked: !!h.done }}
            onPress={() => onToggle(h)}
          >
            <Ionicons
              name={h.done ? "checkmark-circle" : "ellipse-outline"}
              size={30}
              color={h.done ? colors.primaire : colors.discret}
            />
          </Pressable>
        </View>
      ))}
    </View>
  );
}
const s = StyleSheet.create({
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.bord,
    backgroundColor: colors.carte,
  },
  infos: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  icone: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
