"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getColomboCalendarDate,
  getDevelopmentPreviewId,
  getSeasonalExperience,
  getSeasonalExperienceById,
} from "@/lib/seasonal/seasonal-engine";
import { SEASONAL_CONFIG } from "@/lib/seasonal/seasonal-config";
import type {
  SeasonalExperience,
  SeasonalPalette,
} from "@/lib/seasonal/seasonal-types";

interface SeasonalContextValue {
  experience: SeasonalExperience;
  currentYear: number;
}

const normalExperience = getSeasonalExperienceById("normal");
const SeasonalContext = createContext<SeasonalContextValue>({
  experience: normalExperience,
  currentYear: 0,
});

const PALETTE_VARIABLES: ReadonlyArray<
  [keyof SeasonalPalette, `--seasonal-${string}`]
> = [
  ["heroBackground", "--seasonal-hero-bg"],
  ["foreground", "--seasonal-foreground"],
  ["mutedForeground", "--seasonal-muted"],
  ["accent", "--seasonal-accent"],
  ["secondary", "--seasonal-secondary"],
  ["gold", "--seasonal-gold"],
  ["cta", "--seasonal-cta"],
  ["ctaHover", "--seasonal-cta-hover"],
  ["ctaForeground", "--seasonal-cta-foreground"],
  ["bannerBackground", "--seasonal-banner-bg"],
  ["bannerForeground", "--seasonal-banner-foreground"],
  ["navBackground", "--seasonal-nav-bg"],
  ["navForeground", "--seasonal-nav-foreground"],
  ["particlePrimary", "--seasonal-particle-primary"],
  ["particleSecondary", "--seasonal-particle-secondary"],
  ["particleTertiary", "--seasonal-particle-tertiary"],
];

function applyPalette(palette: SeasonalPalette) {
  const rootStyle = document.documentElement.style;
  for (const [key, variable] of PALETTE_VARIABLES) {
    rootStyle.setProperty(variable, palette[key]);
  }
}

export function SeasonalProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<SeasonalContextValue>({
    experience: normalExperience,
    currentYear: 0,
  });

  useEffect(() => {
    const updateSeason = () => {
      const now = new Date();
      const calendarDate = getColomboCalendarDate(now);
      const previewId = getDevelopmentPreviewId(
        window.location.search,
        process.env.NODE_ENV === "development",
        SEASONAL_CONFIG,
      );
      const experience = previewId
        ? getSeasonalExperienceById(previewId, SEASONAL_CONFIG)
        : getSeasonalExperience(now, SEASONAL_CONFIG);

      document.documentElement.dataset.seasonalTheme = experience.id;
      applyPalette(experience.palette);
      setValue((previous) =>
        previous.experience.id === experience.id &&
        previous.currentYear === calendarDate.year
          ? previous
          : { experience, currentYear: calendarDate.year },
      );
    };

    const updateWhenVisible = () => {
      if (document.visibilityState === "visible") updateSeason();
    };

    updateSeason();
    const intervalId = window.setInterval(updateSeason, 60_000);
    document.addEventListener("visibilitychange", updateWhenVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", updateWhenVisible);
      delete document.documentElement.dataset.seasonalTheme;
      for (const [, variable] of PALETTE_VARIABLES) {
        document.documentElement.style.removeProperty(variable);
      }
    };
  }, []);

  return <SeasonalContext.Provider value={value}>{children}</SeasonalContext.Provider>;
}

export function useSeasonalExperience() {
  return useContext(SeasonalContext);
}
