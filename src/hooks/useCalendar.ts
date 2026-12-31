import { useEffect, useState } from "react";
// Heure actuelle "HH:MM", rafraîchie régulièrement
export function useMaintenant() {
  const lire = () => new Date().toTimeString().slice(0, 5);
  const [heure, setHeure] = useState(lire);
  useEffect(() => {
    const t = setInterval(() => setHeure(lire()), 15000);
    return () => clearInterval(t);
  }, []);
  return heure;
}
