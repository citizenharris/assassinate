const NOVEMBER = 10;

export function isChristmasSeason(date: Date): boolean {
  return date.getMonth() > NOVEMBER || (date.getMonth() === NOVEMBER && date.getDate() >= 15);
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
