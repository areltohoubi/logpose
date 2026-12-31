import type { SQLiteDatabase } from "expo-sqlite";

// Les noms de table et de colonnes viennent du code, jamais de la saisie
export function crud<T extends { id: number }>(table: string) {
  return {
    tous: (db: SQLiteDatabase) => db.getAllAsync<T>(`SELECT * FROM ${table}`),
    parId: (db: SQLiteDatabase, id: number) =>
      db.getFirstAsync<T>(`SELECT * FROM ${table} WHERE id = ?`, id),
    async enregistrer(db: SQLiteDatabase, data: Omit<T, "id">, id?: number) {
      const cols = Object.keys(data).map((c) => `"${c}"`);
      const vals = Object.values(data) as (string | number)[];
      if (id) {
        await db.runAsync(
          `UPDATE ${table} SET ${cols.map((c) => `${c} = ?`)} WHERE id = ?`,
          [...vals, id],
        );
        return id;
      }
      const r = await db.runAsync(
        `INSERT INTO ${table} (${cols}) VALUES (${cols.map(() => "?")})`,
        vals,
      );
      return r.lastInsertRowId;
    },
    supprimer: (db: SQLiteDatabase, id: number) =>
      db.runAsync(`DELETE FROM ${table} WHERE id = ?`, id),
  };
}
