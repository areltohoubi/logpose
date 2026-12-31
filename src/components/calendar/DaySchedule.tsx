import { Fragment } from "react";
import { View } from "react-native";
import { EventCard } from "@/components/events/EventCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Text } from "@/components/ui/Text";
import { colors } from "@/theme";
import type { Element } from "@/hooks/useEvents";

// `maintenant` n'est fourni que pour la journée en cours
export function DaySchedule({
  events,
  maintenant,
}: {
  events: Element[];
  maintenant?: string;
}) {
  if (!events.length) return <EmptyState message="Rien de prévu ce jour." />;
  const rang = maintenant ? events.findIndex((e) => e.heure > maintenant) : -1;
  const position = maintenant && rang < 0 ? events.length : rang;
  const ligne = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingVertical: 4,
      }}
    >
      <Text
        style={{
          width: 40,
          fontSize: 11,
          fontWeight: "700",
          color: colors.discret,
        }}
      >
        {maintenant}
      </Text>
      <View
        style={{
          width: 9,
          height: 9,
          marginHorizontal: 2.5,
          borderRadius: 5,
          backgroundColor: colors.texte,
        }}
      />
      <View style={{ flex: 1, height: 1, backgroundColor: colors.bord }} />
      <Text
        style={{
          fontSize: 10,
          fontWeight: "700",
          backgroundColor: colors.bord,
          paddingHorizontal: 10,
          paddingVertical: 3,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        MAINTENANT
      </Text>
    </View>
  );
  return (
    <View>
      {events.map((e, i) => (
        <Fragment key={e.cle}>
          {i === position && ligne}
          <EventCard
            item={e}
            enCours={
              !!maintenant &&
              !!e.fin &&
              e.heure <= maintenant &&
              maintenant < e.fin
            }
          />
        </Fragment>
      ))}
      {position === events.length && ligne}
    </View>
  );
}
