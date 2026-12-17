export type Stage = "initial" | "pending" | "full";
// In this fictional example, only acceptance consumes the last seat.
export function allocation(stage: Stage) {
  const active = stage === "full" ? 3 : 2;
  return { active, free: 3 - active, invited: stage === "pending" ? 1 : 0 };
}
export const nextStage = { initial: "pending", pending: "full", full: "initial" } as const;
