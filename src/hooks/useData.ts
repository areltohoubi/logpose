import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { SQLiteDatabase, useSQLiteContext } from 'expo-sqlite';

// Recharge à chaque retour sur l'écran ; `charger` doit être stable
export function useData<T>(charger: (db: SQLiteDatabase) => Promise<T>) {
  const db = useSQLiteContext();
  const [data, setData] = useState<T>();
  const recharger = useCallback(() => { charger(db).then(setData); }, [db, charger]);
  useFocusEffect(recharger);
  return [data, recharger] as const;
}
