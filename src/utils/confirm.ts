import { Alert } from "react-native";
export const confirmerSuppression = (
  action: () => void,
  message = "Cette action est définitive.",
) =>
  Alert.alert("Supprimer ?", message, [
    { text: "Annuler", style: "cancel" },
    { text: "Supprimer", style: "destructive", onPress: action },
  ]);
export const erreur = (m: string) => Alert.alert("Vérifiez le formulaire", m);
