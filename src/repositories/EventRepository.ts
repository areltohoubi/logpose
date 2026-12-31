import type { Evenement } from "@/types/event.types";
import { crud } from "./crud";
export const EventRepository = crud<Evenement>("events");
