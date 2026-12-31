import type { SQLiteDatabase } from "expo-sqlite";
import { crud } from "./crud";
import type { Habitude } from "@/types/habit.types";
import { jourSemaine } from "@/utils/date";

export const HabitRepository = {
  ...crud<Habitude>("habits"),
  duJour: async (db: SQLiteDatabase, date: string) =>
    (
      await db.getAllAsync<Habitude>(
        "SELECT h.*, l.date IS NOT NULL AS done FROM habits h LEFT JOIN habit_logs l ON l.habit_id = h.id AND l.date = ?",
        date,
      )
    ).filter(
      (h) => date >= h.start_date && h.days.includes(String(jourSemaine(date))),
    ),
  basculer: (db: SQLiteDatabase, h: Habitude, date: string) =>
    db.runAsync(
      h.done
        ? "DELETE FROM habit_logs WHERE habit_id = ? AND date = ?"
        : "INSERT INTO habit_logs (habit_id,date) VALUES (?,?)",
      h.id,
      date,
    ),
};
