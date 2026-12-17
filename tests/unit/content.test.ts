import { describe, expect, it } from "vitest";
import { z } from "zod";
import { allocation, nextStage } from "../../components/access";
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
it("content/*.json has matching keys and non-empty translations", () => {
  const schema = z.record(z.string(), z.string().trim().min(1));
  schema.parse(fr);
  schema.parse(en);
  expect(Object.keys(fr).sort()).toEqual(Object.keys(en).sort());
});
