import { colors } from "@/theme";
import { Pressable, Text, View } from "react-native";

type P = {
  options: [string, string][];
  actifs: string;
  onPress: (v: string) => void;
};
export function Chips({ options, actifs, onPress }: P) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
      {options.map(([v, label]) => {
        const on = actifs.split("|").includes(v);
        return (
          <Pressable
            key={v}
            accessibilityState={{ selected: on }}
            onPress={() => onPress(v)}
            style={{
              padding: 10,
              borderRadius: 10,
              backgroundColor: on ? colors.primaire : colors.sable,
            }}
          >
            <Text style={{ color: on ? "#fff" : colors.texte }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
export function Jours({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Chips
      options={["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((l, i) => [
        String(i),
        l,
      ])}
      actifs={value.split("").join("|")}
      onPress={(d) =>
        onChange(
          value.includes(d)
            ? value.replace(d, "")
            : [...value, d].sort().join(""),
        )
      }
    />
  );
}
