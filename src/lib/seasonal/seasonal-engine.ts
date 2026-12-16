import { SEASONAL_CONFIG } from "@/lib/seasonal/seasonal-config";
import {
  getColomboCalendarDate,
  getMonthDayNumber,
  assertValidIsoDate,
  type ColomboCalendarDate,
} from "@/lib/seasonal/seasonal-date-utils";
import type {
  SeasonalConfig,
  SeasonalDateRule,
  SeasonalExperience,
  SeasonalExperienceId,
} from "@/lib/seasonal/seasonal-types";

function isWithinDateRule(
  date: ColomboCalendarDate,
  dateRule: SeasonalDateRule,
  experienceName: string,
): boolean {
  if (dateRule.type === "annual") {
    const currentDate = date.month * 100 + date.day;
    const startDate = getMonthDayNumber(
      dateRule.start.month,
      dateRule.start.day,
    );
    const endDate = getMonthDayNumber(dateRule.end.month, dateRule.end.day);

    return startDate <= endDate
      ? currentDate >= startDate && currentDate <= endDate
      : currentDate >= startDate || currentDate <= endDate;
  }

  for (const year of [date.year, date.year - 1]) {
    const range = dateRule.datesByYear[String(year)];
    if (!range) continue;

    assertValidIsoDate(range.start, `${experienceName} ${year} start`);
    assertValidIsoDate(range.end, `${experienceName} ${year} end`);

    if (range.start <= range.end) {
      if (date.isoDate >= range.start && date.isoDate <= range.end) return true;
    } else if (date.isoDate >= range.start || date.isoDate <= range.end) {
      return true;
    }
  }

  return false;
}

function getExperienceById(
  id: SeasonalExperienceId,
  config: SeasonalConfig,
): SeasonalExperience {
  const experience = config.events.find((event) => event.id === id);
  if (!experience) {
    throw new Error(`Seasonal configuration is missing the "${id}" experience.`);
  }
  return experience;
}

export function getSeasonalExperience(
  date: Date = new Date(),
  config: SeasonalConfig = SEASONAL_CONFIG,
): SeasonalExperience {
  const colomboDate = getColomboCalendarDate(date);
  const override = config.dateOverrides[colomboDate.isoDate];

  if (override) {
    const experience = getExperienceById(override, config);
    if (!experience.enabled) {
      throw new Error(
        `Date override ${colomboDate.isoDate} points to disabled event "${override}".`,
      );
    }
    return experience;
  }

  const activeExperience = config.events
    .filter(
      (
        event,
      ): event is SeasonalExperience & { dateRule: SeasonalDateRule } =>
        event.enabled && event.dateRule !== null,
    )
    .filter((event) =>
      isWithinDateRule(colomboDate, event.dateRule, event.displayName),
    )
    .sort(
      (left, right) =>
        right.priority - left.priority || left.id.localeCompare(right.id),
    )[0];

  return activeExperience ?? getExperienceById("normal", config);
}

export function getSeasonalExperienceById(
  id: SeasonalExperienceId,
  config: SeasonalConfig = SEASONAL_CONFIG,
): SeasonalExperience {
  return getExperienceById(id, config);
}

export function getDevelopmentPreviewId(
  search: string,
  isDevelopment: boolean,
  config: SeasonalConfig = SEASONAL_CONFIG,
): SeasonalExperienceId | null {
  if (!isDevelopment) return null;

  const previewId = new URLSearchParams(search).get("seasonalPreview");
  return (
    config.events.find((experience) => experience.id === previewId)?.id ?? null
  );
}

export { getColomboCalendarDate };
