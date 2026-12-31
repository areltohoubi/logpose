import type { Etape, Routine } from "@/types/routine.types";
import type { SQLiteDatabase } from "expo-sqlite";
import { crud } from "./crud";

const base = crud<Routine>("routines");
export const RoutineRepository = {
  ...base,
  etapes: async (db: SQLiteDatabase, id: number) =>
    (
      await db.getAllAsync<{ name: string; duration: number }>(
        "SELECT name, duration FROM routine_steps WHERE routine_id = ? ORDER BY position",
        id,
      )
    ).map((e) => ({ name: e.name, duration: String(e.duration) })),
  async complet(
    db: SQLiteDatabase,
    data: Omit<Routine, "id">,
    etapes: Etape[],
    id?: number,
  ) {
    let rid = 0;
    await db.withTransactionAsync(async () => {
      rid = await base.enregistrer(db, data, id);
      await db.runAsync("DELETE FROM routine_steps WHERE routine_id = ?", rid);
      for (const [i, e] of etapes.entries())
        await db.runAsync(
          "INSERT INTO routine_steps (routine_id,name,duration,position) VALUES (?,?,?,?)",
          rid,
          e.name.trim(),
          Number(e.duration),
          i,
        );
    });
    return rid;
  },
};
