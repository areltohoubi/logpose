import { toISO } from "@/utils/date";
import type { SQLiteDatabase } from "expo-sqlite";

// Données de démonstration (à retirer en production)
export async function seed(db: SQLiteDatabase) {
  const events = [
    ["Routine du matin", "06:00", "08:00", "Routine"],
    ["Travail profond", "09:00", "11:00", "Concentration"],
    ["Pause déjeuner", "12:00", "13:00", "Personnel"],
    ["Réunion client", "14:00", "15:00", "Travail"],
    ["Séance de sport", "18:00", "19:00", "Santé"],
  ];
  for (const [t, s, e, c] of events)
    await db.runAsync(
      'INSERT INTO events (title,date,start,"end",category) VALUES (?,?,?,?,?)',
      t,
      toISO(),
      s,
      e,
      c,
    );
  const habits: [string, number][] = [
    ["Lecture", 20],
    ["Exercice", 45],
    ["Apprentissage", 30],
    ["Méditation", 10],
  ];
  for (const [n, d] of habits)
    await db.runAsync("INSERT INTO habits (name,duration) VALUES (?,?)", n, d);
}
