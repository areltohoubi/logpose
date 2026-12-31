import { View } from "react-native";
import { Text } from "./Text";
import { colors } from "@/theme";

export const Repere = () => (
  <View
    style={{
      width: 4,
      height: 20,
      borderRadius: 2,
      backgroundColor: colors.primaire,
    }}
  />
);

export function Section({ titre, badge }: { titre: string; badge: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Repere />
      <Text
        accessibilityRole="header"
        style={{ flex: 1, fontSize: 20, fontWeight: "800" }}
      >
        {titre}
      </Text>
      <Text
        style={{
          fontSize: 12,
          fontWeight: "700",
          backgroundColor: colors.bord,
          paddingHorizontal: 12,
          paddingVertical: 5,
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        {badge}
      </Text>
    </View>
  );
}
