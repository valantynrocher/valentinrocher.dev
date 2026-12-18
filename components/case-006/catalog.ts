export const definitions = {
  spaces: ["category", "image", "capacity"],
  equipment: ["category", "image", "properties"],
  services: ["category"],
} as const;

export type Definition = keyof typeof definitions;
export type Feature = (typeof definitions)[Definition][number];
export type Entry = {
  name: string;
  category: "shared" | "workspace";
  image: "coral" | "yellow" | "pink";
  capacity: number;
  properties: string;
};
export type ProjectedEntry = {
  index: number;
  name: string;
  category: Entry["category"] | null;
  image: Entry["image"] | null;
  capacity: number | null;
  properties: string | null;
};

export function allowedFeatures(definition: Definition): readonly Feature[] {
  return definitions[definition];
}

export function normalizeFeatures(definition: Definition, enabled: readonly Feature[]): Feature[] {
  return definitions[definition].filter((feature) => enabled.includes(feature));
}

export function project(
  definition: Definition,
  enabled: readonly Feature[],
  entries: readonly Entry[],
): ProjectedEntry[] {
  const active = new Set(normalizeFeatures(definition, enabled));
  return entries.flatMap((entry, index) => {
    const name = entry.name.trim();
    if (!name) return [];
    return [
      {
        index,
        name,
        category: active.has("category") ? entry.category : null,
        image: active.has("image") ? entry.image : null,
        capacity: active.has("capacity") ? entry.capacity : null,
        properties:
          active.has("properties") && entry.properties.trim() ? entry.properties.trim() : null,
      },
    ];
  });
}

export function initialEntries(definition: Definition): Entry[] {
  const examples: Record<Definition, Entry[]> = {
    spaces: [
      {
        name: "Atelier des pins",
        category: "shared",
        image: "coral",
        capacity: 8,
        properties: "Lumière naturelle",
      },
      {
        name: "La verrière",
        category: "workspace",
        image: "yellow",
        capacity: 14,
        properties: "Accès de plain-pied",
      },
    ],
    equipment: [
      {
        name: "Projecteur nomade",
        category: "shared",
        image: "yellow",
        capacity: 0,
        properties: "HDMI · 4K",
      },
      {
        name: "Kit de mesure",
        category: "workspace",
        image: "pink",
        capacity: 0,
        properties: "Précision · 0,1 mm",
      },
    ],
    services: [
      {
        name: "Accueil visiteurs",
        category: "shared",
        image: "coral",
        capacity: 0,
        properties: "",
      },
      {
        name: "Entretien courant",
        category: "workspace",
        image: "yellow",
        capacity: 0,
        properties: "",
      },
    ],
  };
  return examples[definition].map((entry) => ({ ...entry }));
}
