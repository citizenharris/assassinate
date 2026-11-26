import { describe, expect, it } from "vitest";
import { isChristmasSeason, isTurnedOffThisSeason, seasonOf } from "../src/theme.ts";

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

describe("isTurnedOffThisSeason", () => {
  const december2026 = new Date(2026, 11, 1);

  it("is off when turned off earlier this season", () => {
    expect(isTurnedOffThisSeason("2026", december2026)).toBe(true);
  });

  it("is on when turned off in an earlier season", () => {
    expect(isTurnedOffThisSeason("2025", december2026)).toBe(false);
  });

  it("is on when never turned off", () => {
    expect(isTurnedOffThisSeason(null, december2026)).toBe(false);
  });

  it("recognises the season it was turned off in, from 15 November on", () => {
    const turnedOffOn15Nov = seasonOf(new Date(2026, 10, 15));
    expect(isTurnedOffThisSeason(turnedOffOn15Nov, new Date(2026, 11, 31, 23, 59))).toBe(true);
  });
});
