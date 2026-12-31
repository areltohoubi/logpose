const enMinutes = (h: string) =>
  Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
export const ajouterMinutes = (h: string, n: number) => {
  const t = (enMinutes(h) + n) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
// Gère le passage de minuit (ex. 22:30 → 06:30)
export const dureeEntre = (a: string, b: string) => {
  const t = (enMinutes(b) - enMinutes(a) + 1440) % 1440;
  return `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`;
};
export const minutesEntre = (a: string, b: string) =>
  (enMinutes(b) - enMinutes(a) + 1440) % 1440;
export const formatDuree = (min: number) =>
  `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, "0") : ""}`;
