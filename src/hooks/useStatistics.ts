import { useCallback } from "react";
import { SQLiteDatabase } from "expo-sqlite";
import { useData } from "./useData";
import { ajouter, jourSemaine, toISO } from "@/utils/date";

// Habitudes cochées du lundi au dimanche ; decalage 0 = semaine en cours, -1 = précédente
export function useSemaine(decalage: number) {
  const reference = ajouter(toISO(), 7 * decalage);
  const lundi = ajouter(reference, -jourSemaine(reference));
  const charger = useCallback(
    async (db: SQLiteDatabase) => {
      const lignes = await db.getAllAsync<{ date: string; n: number }>(
        "SELECT date, COUNT(*) AS n FROM habit_logs WHERE date BETWEEN ? AND ? GROUP BY date",
        lundi,
        ajouter(lundi, 6),
      );
      return Array.from(
        { length: 7 },
        (_, i) => lignes.find((l) => l.date === ajouter(lundi, i))?.n ?? 0,
      );
    },
    [lundi],
  );
  const valeurs = useData(charger)[0] ?? Array<number>(7).fill(0);
  return { valeurs, lundi, dimanche: ajouter(lundi, 6) };
}
