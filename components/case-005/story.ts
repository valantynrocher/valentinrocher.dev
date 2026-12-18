import { allocation, initial, transition } from "./access";

// Each chapter resolves from the preceding result, including the failed attempt.
// Seeking is a lookup, so replaying a scene cannot repeat a business operation.
const invitation = transition(initial, "invite");
const blocked = transition(invitation, "accept");
const expanded = transition(blocked, "expand");
const member = transition(expanded, "accept");

export const scenes = [
  { id: "team", result: initial, actionMs: 0, readMs: 6000 },
  { id: "invite", result: invitation, actionMs: 1700, readMs: 6200 },
  { id: "blocked", result: blocked, actionMs: 1250, readMs: 6200 },
  { id: "expand", result: expanded, actionMs: 950, readMs: 6200 },
  { id: "join", result: member, actionMs: 1450, readMs: 6200 },
  { id: "summary", result: member, actionMs: 0, readMs: 0 },
] as const;
export type Scene = (typeof scenes)[number]["id"];
export const last = scenes.length - 1;

export function snapshot(index: number, acting: boolean) {
  return allocation(scenes[acting ? index - 1 : index].result);
}
