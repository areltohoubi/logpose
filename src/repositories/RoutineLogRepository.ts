import type { SQLiteDatabase } from "expo-sqlite";
export const RoutineLogRepository = {
  async terminer(db: SQLiteDatabase, id: number, date: string) {
    await db.runAsync(
      "DELETE FROM routine_logs WHERE routine_id = ? AND date = ?",
      id,
      date,
    );
    await db.runAsync(
      "INSERT INTO routine_logs (routine_id,date) VALUES (?,?)",
      id,
      date,
    );
  },
};
