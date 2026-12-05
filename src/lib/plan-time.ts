import type { Plan } from "./types";

/**
 * Rough session length: about 45 s of work per set plus the planned rest, and
 * about 1.5 minutes per exercise to set up the machine and walk over.
 */
export function planMinutes(plan: Plan): number {
  const sec = plan.items.reduce(
    (n, it) => n + it.sets * (45 + (it.warmup ? 20 : it.restSec || 60)) + 90,
    0,
  );
  return Math.max(5, Math.round(sec / 60 / 5) * 5);
}
