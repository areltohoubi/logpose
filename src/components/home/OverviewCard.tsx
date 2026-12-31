import { Image, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "@/components/ui/Text";
import { illustrations } from "@/constants/illustrations";
import { colors } from "@/theme";

type P = {
  valeur: string;
  titre: string;
  detail: string;
  icone: "calendar-outline" | "checkmark-circle-outline";
  fonce?: boolean;
  onPress: () => void;
};
export function OverviewCard({
  valeur,
  titre,
  detail,
  icone,
  fonce,
  onPress,
}: P) {
  const image = illustrations[fonce ? "Luffy" : "Home_zoro"];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 150,
        overflow: "hidden",
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.bord,
        padding: 12,
        gap: 2,
        backgroundColor: fonce ? colors.vertPale : colors.sable,
      }}
    >
      {image && (
        <Image
          source={image}
          resizeMode="contain"
          style={{
            position: "absolute",
            right: -30,
            bottom: 0,
            width: "100%",
            height: "100%",
          }}
        />
      )}
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: fonce ? "#F4979233" : "#F7C45A55",
        }}
      >
        <Ionicons
          name={icone}
          size={19}
          color={fonce ? colors.accent : colors.texte}
        />
      </View>
      <Text style={{ fontSize: 30, fontWeight: "800", marginTop: 8 }}>
        {valeur}
      </Text>
      <Text style={{ fontWeight: "700", fontSize: 13, }}>{titre}</Text>
      <Text style={{ fontSize: 12, color: colors.discret }}>{detail}</Text>
    </Pressable>
  );
}
