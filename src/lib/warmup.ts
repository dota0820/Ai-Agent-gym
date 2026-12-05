import { EX_BY_ID } from "./exercises";
import type { CustomExercise } from "./types";

/** Warm-ups and mobility drills: no weight, no progression, not counted as working exercises. */
export function isWarmup(
  ex: { warmup?: boolean; exerciseId?: string },
  custom: CustomExercise[] = [],
): boolean {
  if (ex.warmup) return true;
  if (!ex.exerciseId) return false;
  const lib =
    EX_BY_ID[ex.exerciseId] ?? custom.find((c) => c.id === ex.exerciseId);
  return lib?.group === "mobility";
}

/** Working (non-warm-up) items of a plan. */
export const workingItems = <
  T extends { warmup?: boolean; exerciseId?: string },
>(
  items: T[],
  custom: CustomExercise[] = [],
) => items.filter((it) => !isWarmup(it, custom));
