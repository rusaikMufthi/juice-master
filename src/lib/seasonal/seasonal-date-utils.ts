export interface ColomboCalendarDate {
  year: number;
  month: number;
  day: number;
  isoDate: string;
}

const COLOMBO_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  calendar: "gregory",
  day: "2-digit",
  month: "2-digit",
  timeZone: "Asia/Colombo",
  year: "numeric",
});

export function getColomboCalendarDate(date: Date): ColomboCalendarDate {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError("Cannot determine a seasonal date from an invalid Date.");
  }

  const parts = COLOMBO_DATE_FORMATTER.formatToParts(date);
  const getPart = (type: Intl.DateTimeFormatPartTypes) => {
    const value = parts.find((part) => part.type === type)?.value;
    if (!value) {
      throw new Error(`Missing ${type} while formatting the Colombo date.`);
    }
    return Number(value);
  };
  const year = getPart("year");
  const month = getPart("month");
  const day = getPart("day");

  return {
    year,
    month,
    day,
    isoDate: `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  };
}

export function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const candidate = new Date(Date.UTC(year, month - 1, day));

  return (
    candidate.getUTCFullYear() === year &&
    candidate.getUTCMonth() === month - 1 &&
    candidate.getUTCDate() === day
  );
}

export function assertValidIsoDate(value: string, label: string): void {
  if (!isValidIsoDate(value)) {
    throw new RangeError(
      `Invalid seasonal date "${value}" for ${label}; use a real YYYY-MM-DD date.`,
    );
  }
}

export function getMonthDayNumber(month: number, day: number): number {
  const candidate = new Date(Date.UTC(2000, month - 1, day));
  if (
    candidate.getUTCMonth() !== month - 1 ||
    candidate.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid annual seasonal date: month ${month}, day ${day}.`);
  }
  return month * 100 + day;
}
