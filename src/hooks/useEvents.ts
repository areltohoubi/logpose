import { useData } from "./useData";
import { useRoutines } from "./useRoutines";
import { EventRepository } from "@/repositories/EventRepository";
import { aLieu } from "@/services/recurrence.service";
import { jourSemaine } from "@/utils/date";

export function useAgenda() {
  const events = useData(EventRepository.tous)[0] ?? [];
  const routines = useRoutines();
  return (iso: string) =>
    [
      ...events
        .filter((e) => aLieu(e, iso))
        .map((e) => ({
          cle: `e${e.id}`,
          href: `/events/${e.id}` as const,
          titre: e.title,
          heure: e.start,
          fin: e.end,
          detail: `${e.category}, jusqu’à ${e.end}`,
          categorie: e.category,
        })),
      ...routines
        .filter((r) => r.days.includes(String(jourSemaine(iso))))
        .map((r) => ({
          cle: `r${r.id}`,
          href: `/routines/${r.id}` as const,
          titre: r.name,
          heure: r.start,
          fin: r.type === "sommeil" ? "" : r.end_time,
          detail: r.end_time ? `Routine, jusqu’à ${r.end_time}` : "Routine",
          categorie: "Routine",
        })),
    ].sort((a, b) => a.heure.localeCompare(b.heure));
}
export type Element = ReturnType<ReturnType<typeof useAgenda>>[number];
export const useEvents = (date: string) => useAgenda()(date);
