const NOVEMBER = 10;

export function isChristmasSeason(date: Date): boolean {
  return date.getMonth() > NOVEMBER || (date.getMonth() === NOVEMBER && date.getDate() >= 15);
}

export const CHRISTMAS_THEMES = ["candy-cane", "holly"] as const;

export type ChristmasTheme = (typeof CHRISTMAS_THEMES)[number];

export const DEFAULT_CHRISTMAS_THEME: ChristmasTheme = "holly";

// Unknown names fall back to the default, so a theme dropped in a later
// release still leaves the player with a Christmas theme rather than none.
export function parseChristmasTheme(stored: string | null): ChristmasTheme {
  return CHRISTMAS_THEMES.find((theme) => theme === stored) ?? DEFAULT_CHRISTMAS_THEME;
}

/** A Christmas season, identified by the calendar year it falls in. */
export type Season = number;

/** The calendar year the season falls in, for any date within it. */
export function seasonOf(date: Date): Season {
  return date.getFullYear();
}

// The season sits inside one calendar year, so an off choice saved in an
// earlier season no longer matches and the theme comes back on its own.
export function isTurnedOffThisSeason(offSeason: Season | null, now: Date): boolean {
  return offSeason === seasonOf(now);
}
