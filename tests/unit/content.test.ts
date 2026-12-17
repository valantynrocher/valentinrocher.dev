import { describe, expect, it } from "vitest";
import { z } from "zod";
import { allocation, nextStage } from "../../components/case-005/access";
import seatsEn from "../../components/case-005/en.json";
import seatsFr from "../../components/case-005/fr.json";
import en from "../../content/en.json";
import fr from "../../content/fr.json";

describe("three paid seats", () => {
  it("reserves no seat for a pending invitation", () => {
    expect(allocation("initial")).toEqual({ active: 2, free: 1, invited: 0 });
    expect(allocation(nextStage.initial)).toEqual({ active: 2, free: 1, invited: 1 });
  });
  it("grants access on acceptance and allows a replay", () => {
    expect(allocation(nextStage.pending)).toEqual({ active: 3, free: 0, invited: 0 });
    expect(nextStage.full).toBe("initial");
  });
});
it.each([
  ["homepage", fr, en],
  ["CASE-005", seatsFr, seatsEn],
] as const)("%s has matching keys and non-empty translations", (_, french, english) => {
  const schema = z.record(z.string(), z.string().trim().min(1));
  schema.parse(french);
  schema.parse(english);
  expect(Object.keys(french).sort()).toEqual(Object.keys(english).sort());
});
