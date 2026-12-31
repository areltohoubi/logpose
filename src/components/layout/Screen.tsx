import { colors, space } from "@/theme";
import { router } from "expo-router";
import { ReactNode } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function Screen({
  children,
  retour,
}: {
  children: ReactNode;
  retour?: boolean;
}) {
  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
      >
        {retour && (
          <Text
            accessibilityRole="button"
            onPress={() => router.back()}
            style={s.retour}
          >
            ‹ Retour
          </Text>
        )}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.fond, paddingBottom: space.xxxl },
  content: { padding: space.l, gap: space.l },
  retour: { color: colors.accent, fontSize: 16, paddingVertical: 4 },
}); 
