import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { colors } from "@/theme";

export function StatisticsCard({
  valeur,
  libelle,
}: {
  valeur: string;
  libelle: string;
}) {
  return (
    <Card style={{ flex: 1, gap: 4 }}>
      <Text style={{ fontSize: 24, fontWeight: "800", color: colors.primaire }}>
        {valeur}
      </Text>
      <Text style={{ fontSize: 13, color: colors.discret }}>{libelle}</Text>
    </Card>
  );
}
