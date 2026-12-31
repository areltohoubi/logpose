export const toISO = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const dateLongue = (iso = toISO()) =>
  new Date(`${iso}T12:00`).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
export const semaine = () =>
  Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i);
    return d;
  });
export const depuisISO = (iso: string) => new Date(`${iso}T12:00`);
export const jourSemaine = (iso: string) => (depuisISO(iso).getDay() + 6) % 7; // 0 = lundi
export const ajouter = (iso: string, n: number) => {
  const d = depuisISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};
export const moisVoisin = (iso: string, n: number) => {
  const d = depuisISO(iso);
  return toISO(new Date(d.getFullYear(), d.getMonth() + n, 1));
};
