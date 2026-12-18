import { describe, expect, it } from "vitest";
import { z } from "zod";
import { allocation, initial, transition } from "../../components/case-005/access";
import seatsEn from "../../components/case-005/en.json";
import seatsFr from "../../components/case-005/fr.json";
import { scenes, snapshot } from "../../components/case-005/story";
import {
  allowedFeatures,
  type Entry,
  initialEntries,
  normalizeFeatures,
  project,
} from "../../components/case-006/catalog";
import catalogEn from "../../components/case-006/en.json";
import catalogFr from "../../components/case-006/fr.json";
import studyEn from "../../content/access.en.json";
import studyFr from "../../content/access.fr.json";
import en from "../../content/en.json";
import fr from "../../content/fr.json";

it.each([
  ["fr", studyFr],
  ["en", studyEn],
] as const)("CASE-005 has complete %s copy", (_, study) => {
  const line = z.string().trim().min(1);
  const section = (count: number) =>
    z.strictObject({ heading: line, paragraphs: z.array(line).length(count) });
  z.strictObject({
    subtitle: line,
    intro: section(2),
    role: section(3),
    choices: line,
    decisions: z.array(section(2)).length(3),
    delivery: line,
    lead: line,
    features: z.array(line).length(7),
    billing: line,
    outcome: section(3),
    lesson: section(2),
  }).parse(study);
});

describe("access", () => {
  it("counts active members independently from assigned seats", () => {
    const invited = { paid: 2, assigned: 2, active: 2, invited: 1, free: 0 };
    const accepted = { ...invited, active: 3, invited: 0 };
    const assigned = { ...accepted, paid: 3, assigned: 3 };
    expect(scenes.map((_, i) => snapshot(i, false))).toEqual([
      invited,
      accepted,
      assigned,
      assigned,
      assigned,
    ]);
    scenes.forEach(({ actionMs }, i) => {
      if (actionMs)
        expect(snapshot(i, true)).toEqual(i ? snapshot(i - 1, false) : allocation(initial));
    });
  });
  it("requires an invitation but no free seat to join", () => {
    expect(transition(initial, "accept")).toBe(initial);
    const pending = transition(initial, "invite");
    expect(allocation(pending).assigned).toBe(2);
    const member = transition(pending, "accept");
    expect(member).toBe("member");
    expect(transition(member, "accept")).toBe(member);
    expect(transition(member, "invite")).toBe(member);
  });
  it("only buys and assigns a seat for a member, once", () => {
    const pending = transition(initial, "invite");
    expect(transition(initial, "buyAndAssign")).toBe(initial);
    expect(transition(pending, "buyAndAssign")).toBe(pending);
    const assigned = transition(transition(pending, "accept"), "buyAndAssign");
    expect(assigned).toBe("assigned");
    expect(transition(assigned, "buyAndAssign")).toBe(assigned);
  });
});
it("projects only permitted attributes for visible entries", () => {
  const e: Entry = {
    name: " B ",
    category: "shared",
    capacity: 4,
    image: "pink",
    properties: " precise ",
  };
  expect(project("spaces", [], [{ ...e, name: " " }])).toEqual([]);
  expect(project("equipment", ["capacity"], [e])[0]).toEqual({
    index: 0,
    name: "B",
    category: null,
    image: null,
    capacity: null,
    properties: null,
  });
  expect(project("spaces", ["capacity", "image", "category", "properties"], [e])[0]).toEqual({
    index: 0,
    name: "B",
    category: "shared",
    capacity: 4,
    image: "pink",
    properties: null,
  });
});

describe("reference definitions", () => {
  it("allow only the capabilities declared by each definition", () => {
    expect(allowedFeatures("spaces")).toEqual(["category", "image", "capacity"]);
    expect(allowedFeatures("equipment")).toEqual(["category", "image", "properties"]);
    expect(allowedFeatures("services")).toEqual(["category"]);
    expect(normalizeFeatures("services", ["capacity", "category", "image"])).toEqual(["category"]);
  });
  it("resets entries for each definition and supports an empty projection", () => {
    expect(initialEntries("spaces")).toHaveLength(2);
    expect(initialEntries("equipment")[0].properties).toBe("HDMI · 4K");
    expect(
      project("services", ["category"], [{ ...initialEntries("services")[0], name: "  " }]),
    ).toEqual([]);
  });
});

it("keeps CASE-006 a non-indexable draft", async () => {
  const { publication, indexable } = await import("../../content/site");
  expect(publication.data).toBe("draft");
  expect(indexable).toBe(false);
});
it.each([
  ["CASE-006", catalogFr, catalogEn],
  ["homepage", fr, en],
  ["CASE-005", seatsFr, seatsEn],
] as const)("%s has matching keys and non-empty translations", (_, french, english) => {
  const schema = z.record(z.string(), z.string().trim().min(1));
  schema.parse(french);
  schema.parse(english);
  expect(Object.keys(french).sort()).toEqual(Object.keys(english).sort());
});
