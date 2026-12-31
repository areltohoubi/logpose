import { HabitRepository } from "@/repositories/HabitRepository";
import type { Habitude } from "@/types/habit.types";
import { toISO } from "@/utils/date";
import { useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";

export function useHabits() {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<Habitude[]>([]);
  const charger = useCallback(() => {
    HabitRepository.duJour(db, toISO()).then(setHabits);
  }, [db]);
  useFocusEffect(charger);
  const basculer = async (h: Habitude) => {
    await HabitRepository.basculer(db, h, toISO());
    charger();
  };
  const faites = habits.filter((h) => h.done).length;
  return {
    habits,
    basculer,
    faites,
    taux: habits.length ? faites / habits.length : 0,
  };
}
