import { describe, expect, it } from "vitest";
import { z } from "zod";
import { allocation, initial, transition } from "../../components/case-005/access";
import seatsEn from "../../components/case-005/en.json";
import seatsFr from "../../components/case-005/fr.json";
import { scenes, snapshot } from "../../components/case-005/story";
import { type Entry, project } from "../../components/case-006/catalog";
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
  it("plays the failed attempt before adding capacity and activating Sam", () => {
    expect(scenes.map((_, i) => snapshot(i, false))).toEqual([
      { paid: 2, active: 2, invited: 0, free: 0 },
      { paid: 2, active: 2, invited: 1, free: 0 },
      { paid: 2, active: 2, invited: 1, free: 0 },
      { paid: 3, active: 2, invited: 1, free: 1 },
      { paid: 3, active: 3, invited: 0, free: 0 },
      { paid: 3, active: 3, invited: 0, free: 0 },
    ]);
    scenes.forEach(({ actionMs }, i) => {
      if (actionMs) expect(snapshot(i, true)).toEqual(snapshot(i - 1, false));
    });
  });
  it("blocks acceptance without a seat or invitation", () => {
    const pending = transition(initial, "invite");
    expect(allocation(pending)).toEqual({ active: 2, paid: 2, free: 0, invited: 1 });
    expect(transition(pending, "accept")).toEqual(pending);
    const ready = transition(initial, "expand");
    expect(transition(ready, "accept")).toEqual(ready);
    expect(allocation(transition(ready, "invite")).free).toBe(1);
  });
  it("assigns exactly once regardless of action order", () => {
    const pending = transition(transition(initial, "invite"), "expand");
    expect(pending).toEqual(transition(transition(initial, "expand"), "invite"));
    const end = transition(pending, "accept");
    expect(allocation(end)).toEqual({ active: 3, paid: 3, free: 0, invited: 0 });
    expect(transition(transition(transition(end, "invite"), "expand"), "accept")).toEqual(end);
  });
});
it("applies only permitted attributes and groups visible entries", () => {
  const e: Entry = { name: " B ", group: "b", capacity: 4, color: "pink" };
  expect(project("rooms", [], [{ ...e, name: " " }])).toEqual([]);
  expect(project("tools", ["capacity"], [e])[0]).toEqual({
    index: 0,
    name: "B",
    group: null,
    color: null,
    capacity: null,
  });
  expect(project("rooms", ["capacity", "color", "group"], [e, { ...e, group: "a" }])[0]).toEqual({
    index: 1,
    name: "B",
    group: "a",
    capacity: 4,
    color: "pink",
  });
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
