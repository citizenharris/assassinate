import { describe, expect, it } from "vitest";
import { isChristmasSeason } from "../src/theme.ts";

describe("isChristmasSeason", () => {
  it("starts on 15 November", () => {
    expect(isChristmasSeason(new Date(2026, 10, 15, 0, 0))).toBe(true);
  });

  it("is not in season on 14 November", () => {
    expect(isChristmasSeason(new Date(2026, 10, 14, 23, 59))).toBe(false);
  });

  it("runs until the end of 31 December", () => {
    expect(isChristmasSeason(new Date(2026, 11, 31, 23, 59))).toBe(true);
  });

  it("is not in season on 1 January", () => {
    expect(isChristmasSeason(new Date(2027, 0, 1, 0, 0))).toBe(false);
  });

  it("is not in season in the summer", () => {
    expect(isChristmasSeason(new Date(2026, 6, 1))).toBe(false);
  });
});
