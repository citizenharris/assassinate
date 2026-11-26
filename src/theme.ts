const NOVEMBER = 10;

export function isChristmasSeason(date: Date): boolean {
  return date.getMonth() > NOVEMBER || (date.getMonth() === NOVEMBER && date.getDate() >= 15);
}

/** The value stored when the theme is turned off on `date`. */
export function seasonOf(date: Date): string {
  return String(date.getFullYear());
}

// The season sits inside one calendar year, so an off choice saved in an
// earlier season no longer matches and the theme comes back on its own.
export function isTurnedOffThisSeason(offSeason: string | null, now: Date): boolean {
  return offSeason === seasonOf(now);
}
