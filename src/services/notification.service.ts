import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { SettingsRepository } from "@/repositories/SettingsRepository";
import type { Routine } from "@/types/routine.types";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const rappelsActifs = () =>
  SettingsRepository.lire("rappels", "oui") === "oui";

async function autoriser() {
  if (Platform.OS === "android")
    await Notifications.setNotificationChannelAsync("habitudes", {
      name: "Rappels",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  return (await Notifications.requestPermissionsAsync()).granted;
}
// Expo : 1 = dimanche ; Kairos : 0 = lundi
function chaqueSemaine(
  identifier: string,
  body: string,
  jour: number,
  heure: string,
) {
  const [hour, minute] = heure.split(":").map(Number);
  return Notifications.scheduleNotificationAsync({
    identifier,
    content: { title: "Kairos", body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: ((jour + 1) % 7) + 1,
      hour,
      minute,
      channelId: "habitudes",
    },
  });
}
async function annuler(prefixe: string) {
  for (let d = 0; d < 7; d++)
    await Notifications.cancelScheduledNotificationAsync(`${prefixe}-${d}`);
}

export const annulerRappels = (id: number) => annuler(`habit-${id}`);
export async function programmerRappels(
  id: number,
  nom: string,
  jours: string,
  heure: string,
) {
  await annulerRappels(id);
  if (!heure || !rappelsActifs()) return true;
  if (!(await autoriser())) return false;
  for (const d of jours)
    await chaqueSemaine(
      `habit-${id}-${d}`,
      `C’est le moment : ${nom}`,
      Number(d),
      heure,
    );
  return true;
}

export async function annulerRappelsRoutine(id: number) {
  await annuler(`routine-${id}`);
  await annuler(`reveil-${id}`);
}
export async function programmerRappelsRoutine(
  id: number,
  r: Omit<Routine, "id">,
) {
  await annulerRappelsRoutine(id);
  if (!r.reminder || !rappelsActifs()) return true;
  if (!(await autoriser())) return false;
  for (const d of r.days) {
    await chaqueSemaine(
      `routine-${id}-${d}`,
      `C’est l’heure : ${r.name}`,
      Number(d),
      r.start,
    );
    // Le réveil tombe le lendemain si la nuit passe minuit
    if (r.type === "sommeil")
      await chaqueSemaine(
        `reveil-${id}-${d}`,
        "C’est l’heure de se réveiller",
        (Number(d) + (r.end_time <= r.start ? 1 : 0)) % 7,
        r.end_time,
      );
  }
  return true;
}
