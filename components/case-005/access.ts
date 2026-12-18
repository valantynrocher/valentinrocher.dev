// Léa and Noé already have seats. Sam can join without one.
type State = "outside" | "invited" | "member" | "assigned";
export const initial: State = "outside";

export function allocation(state: State) {
  const active = state === "member" || state === "assigned" ? 3 : 2;
  const assigned = state === "assigned" ? 3 : 2;
  // This scenario buys the extra seat and assigns it in one operation.
  const paid = state === "assigned" ? 3 : 2;
  return { active, assigned, paid, invited: state === "invited" ? 1 : 0, free: paid - assigned };
}

export function transition(state: State, action: "invite" | "accept" | "buyAndAssign"): State {
  if (state === "outside" && action === "invite") return "invited";
  if (state === "invited" && action === "accept") return "member";
  if (state === "member" && action === "buyAndAssign") return "assigned";
  return state;
}
