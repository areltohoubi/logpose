import { Pressable, Text } from "react-native";
import { colors } from "@/theme";
import type { Etape } from "@/types/routine.types";

export function RoutineStep({
  etape,
  rang,
  onPress,
}: {
  etape: Etape;
  rang: number;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{ flexDirection: "row", gap: 10, paddingVertical: 6 }}
    >
      <Text style={{ color: colors.accent, fontWeight: "700" }}>
        {String(rang).padStart(2, "0")}
      </Text>
      <Text style={{ flex: 1, fontWeight: "600", color: colors.texte }}>
        {etape.name}
      </Text>
      <Text style={{ color: colors.discret }}>{etape.duration} min</Text>
    </Pressable>
  );
}
