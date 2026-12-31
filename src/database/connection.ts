import type { SQLiteDatabase } from "expo-sqlite";
import m1 from "./migrations/001_initial";
import m2 from "./migrations/002_events";
import m3 from "./migrations/003_habits";
import m4 from "./migrations/004_routines";
import m5 from "./migrations/005_recurrence";
import m6 from "./migrations/006_habit_details";
import m7 from "./migrations/007_routine_details";
import { seed } from "./seed";

export async function initDB(db: SQLiteDatabase) {
  await db.execAsync("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  const row = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  const version = row?.user_version ?? 0;
  const migrations = [m1, m2, m3, m4, m5, m6, m7];
  if (version >= migrations.length) return;
  await db.withTransactionAsync(async () => {
    for (let i = version; i < migrations.length; i++)
      await db.execAsync(migrations[i]);
    if (version === 0) await seed(db);
    await db.execAsync(`PRAGMA user_version = ${migrations.length}`);
  });
}
