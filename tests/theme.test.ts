import { describe, expect, it } from "vitest";
import {
  isChristmasSeason,
  isTurnedOffThisSeason,
  parseChristmasTheme,
  seasonOf,
} from "../src/theme.ts";

describe("parseChristmasTheme", () => {
  it("reads a known theme", () => {
    expect(parseChristmasTheme("holly")).toBe("holly");
  });

  it("is candy cane when nothing was chosen", () => {
    expect(parseChristmasTheme(null)).toBe("candy-cane");
  });

  it("is candy cane for a theme it doesn't know", () => {
    expect(parseChristmasTheme("tinsel")).toBe("candy-cane");
  });
});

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

describe("seasonOf", () => {
  it("is the calendar year from the first day of the season", () => {
    expect(seasonOf(new Date(2026, 10, 15, 0, 0))).toBe(2026);
  });

  it("is the same calendar year on the last day of the season", () => {
    expect(seasonOf(new Date(2026, 11, 31, 23, 59))).toBe(2026);
  });
});

describe("isTurnedOffThisSeason", () => {
  const december2026 = new Date(2026, 11, 1);

  it("is off when turned off earlier this season", () => {
    expect(isTurnedOffThisSeason(2026, december2026)).toBe(true);
  });

  it("is on when turned off in an earlier season", () => {
    expect(isTurnedOffThisSeason(2025, december2026)).toBe(false);
  });

  it("is on when never turned off", () => {
    expect(isTurnedOffThisSeason(null, december2026)).toBe(false);
  });
});
