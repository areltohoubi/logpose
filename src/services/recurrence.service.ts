import type { Evenement } from "@/types/event.types";
import { jourSemaine } from "@/utils/date";

export function aLieu(e: Evenement, iso: string) {
  if (e.repeat === "none") return e.date === iso;
  if (iso < e.date || (e.until && iso > e.until)) return false;
  if (e.repeat === "weekly") return jourSemaine(iso) === jourSemaine(e.date);
  if (e.repeat === "monthly") return iso.slice(8) === e.date.slice(8);
  return true; // daily
}
