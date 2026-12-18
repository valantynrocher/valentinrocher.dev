import { allocation, initial, transition } from "./access";

const invitation = transition(initial, "invite");
const member = transition(invitation, "accept");
const assigned = transition(member, "buyAndAssign");

// Refresh only reveals the new rights. It never purchases or assigns a seat.
export const scenes = [
  { id: "invite", result: invitation, actionMs: 1800, readMs: 6000 },
  { id: "accept", result: member, actionMs: 1250, readMs: 7600 },
  { id: "expand", result: assigned, actionMs: 1200, readMs: 7800 },
  { id: "refresh", result: assigned, actionMs: 1100, readMs: 6200 },
  { id: "summary", result: assigned, actionMs: 0, readMs: 0 },
] as const;
export const last = scenes.length - 1;

export function snapshot(index: number, acting: boolean) {
  return allocation(acting ? (scenes[index - 1]?.result ?? initial) : scenes[index].result);
}
