import { colors } from "@/theme";
import type { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { Platform, StyleSheet, View } from "react-native";

type TabsScreenOptions = NonNullable<
  ComponentProps<typeof Tabs>["screenOptions"]
>;

const LUXURY_TAB = {
  surface: colors.sable || "#FAF7F2",
  active: colors.primaire || "#1B3B2B",
  inactive: colors.discret || "#92958E",
  activeBg: colors.vertPale || "#E8EEE8",
  border: "rgba(27, 59, 43, 0.09)",
  shadow: "#17291F",
};

export function createTabBarOptions(
  androidBottomInset = 0,
  screenWidth?: number,
) {
  const bottomOffset =
    Platform.OS === "ios" ? 20 : 14 + Math.max(androidBottomInset, 0);

  const capsuleWidth =
    typeof screenWidth === "number" ? Math.min(screenWidth * 0.91, 370) : 350;

  return {
    headerShown: false,

    tabBarActiveTintColor: LUXURY_TAB.active,
    tabBarInactiveTintColor: LUXURY_TAB.inactive,
    tabBarActiveBackgroundColor: "transparent",
    tabBarHideOnKeyboard: true, 

    tabBarLabelStyle: {
      fontSize: 10,
      fontWeight: "700" as const,
      letterSpacing: 0.35,
      marginTop: 3,
      marginBottom: 2,
    },

    tabBarItemStyle: {
      borderRadius: 22,
      marginHorizontal: 3,
      // marginVertical: 5,
      paddingVertical: 3,
      overflow: "hidden" as const,
    },

    tabBarBackground: () => (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            alignItems: "center",
            justifyContent: "center",
          },
        ]}
      >
        <View
          style={{
            width: capsuleWidth,
            height: 66,
            borderRadius: 50,
            backgroundColor: LUXURY_TAB.surface,
            borderWidth: 1,
            borderColor: LUXURY_TAB.border,
            elevation: 12,
            shadowColor: LUXURY_TAB.shadow,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.12,
            shadowRadius: 22,
          }}
        />
      </View>
    ),

    tabBarStyle: {
      position: "absolute" as const,
      left: 0,
      right: 0,
      bottom: bottomOffset,
      height: 66,
      backgroundColor: "transparent",
      borderTopWidth: 0,
      elevation: 0,
      shadowOpacity: 0,
      paddingHorizontal:
        typeof screenWidth === "number"
          ? Math.max(8, (screenWidth - capsuleWidth) / 2) + 7
          : 16,
      paddingTop: 4,
      paddingBottom: 4,
    },
  } satisfies TabsScreenOptions;
}

export const tabBarOptions = createTabBarOptions(0);
