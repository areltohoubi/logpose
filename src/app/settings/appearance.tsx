import { reloadAppAsync } from "expo";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Chips } from "@/components/ui/Chips";
import { SettingsRepository } from "@/repositories/SettingsRepository";

export default function Apparence() {
  return (
    <Screen retour>
      <Header
        titre="Apparence"
        sousTitre="L’application redémarre pour appliquer le thème."
      />
      <Chips
        options={[
          ["systeme", "Système"],
          ["clair", "Clair"],
          ["sombre", "Sombre"],
        ]}
        actifs={SettingsRepository.lire("theme", "systeme")}
        onPress={(v) => {
          SettingsRepository.ecrire("theme", v);
          reloadAppAsync();
        }}
      />
    </Screen>
  );
}
