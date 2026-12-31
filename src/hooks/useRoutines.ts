import { RoutineRepository } from "@/repositories/RoutineRepository";
import { useData } from "./useData";
export const useRoutines = () => useData(RoutineRepository.tous)[0] ?? [];
