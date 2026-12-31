import { Appearance } from "react-native";
import { light } from "./light";
import { dark } from "./dark";
import { SettingsRepository } from "@/repositories/SettingsRepository";

const choix = SettingsRepository.lire("theme", "systeme");
export const sombre =
  choix === "sombre" ||
  (choix === "systeme" && Appearance.getColorScheme() === "dark");
export const colors = sombre ? dark : light;
export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32, xxxl: 48 };
export const radius = { m: 12, l: 16 };
