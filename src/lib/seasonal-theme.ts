export type SeasonalTheme = "christmas" | "new-year" | "normal";

const COLOMBO_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Colombo",
  month: "numeric",
  day: "numeric",
});

export function getSeasonalTheme(date: Date = new Date()): SeasonalTheme {
  const dateParts = COLOMBO_DATE_FORMATTER.formatToParts(date);
  const month = Number(
    dateParts.find((part) => part.type === "month")?.value,
  );
  const day = Number(dateParts.find((part) => part.type === "day")?.value);

  if (month === 12 && day <= 25) return "christmas";
  if ((month === 12 && day >= 26) || (month === 1 && day <= 5)) {
    return "new-year";
  }
  return "normal";
}
