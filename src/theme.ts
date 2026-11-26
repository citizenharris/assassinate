const NOVEMBER = 10;

export function isChristmasSeason(date: Date): boolean {
  return date.getMonth() > NOVEMBER || (date.getMonth() === NOVEMBER && date.getDate() >= 15);
}
