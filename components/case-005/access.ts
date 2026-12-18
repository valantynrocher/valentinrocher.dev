type State = { active: 2 | 3; paid: 2 | 3; invited: 0 | 1 };
export const initial: State = { active: 2, paid: 2, invited: 0 };
export function allocation(state: State) {
  return { ...state, free: state.paid - state.active };
}
// One prospective member. A pending invitation never reserves a seat.
export function transition(state: State, action: "accept" | "invite" | "expand"): State {
  if (action === "expand") return { ...state, paid: 3 };
  if (action === "invite" && state.active === 2) return { ...state, invited: 1 };
  if (action === "accept" && state.invited && allocation(state).free > 0)
    return { ...state, active: 3, invited: 0 };
  return state;
}
