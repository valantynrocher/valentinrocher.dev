export const definitions = {
  rooms: ["group", "color", "capacity"],
  tools: ["group", "color"],
} as const;
export type Definition = keyof typeof definitions;
export type Feature = (typeof definitions.rooms)[number];
export type Entry = { name: string; group: "a" | "b"; color: "pink" | "yellow"; capacity: number };
export function project(def: Definition, enabled: Feature[], entries: Entry[]) {
  const allowed: readonly Feature[] = definitions[def];
  const has = (key: Feature) => enabled.includes(key) && allowed.includes(key);
  return entries
    .flatMap((e, index) =>
      e.name.trim()
        ? [
            {
              index,
              name: e.name.trim(),
              group: has("group") ? e.group : null,
              color: has("color") ? e.color : null,
              capacity: has("capacity") ? e.capacity : null,
            },
          ]
        : [],
    )
    .sort((a, b) => (a.group ?? "").localeCompare(b.group ?? ""));
}
