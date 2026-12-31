import Storage from "expo-sqlite/kv-store";
// Stockage synchrone : le thème doit être lu avant la création des styles
export const SettingsRepository = {
  lire: (cle: string, defaut: string) => Storage.getItemSync(cle) ?? defaut,
  ecrire: (cle: string, valeur: string) => Storage.setItemSync(cle, valeur),
};
