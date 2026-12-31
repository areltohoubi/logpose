export const heureValide = (h: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(h);
export const dateValide = (d: string) => {
  const t = new Date(`${d}T12:00Z`);
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(+t) && t.toISOString().startsWith(d)
  );
};
