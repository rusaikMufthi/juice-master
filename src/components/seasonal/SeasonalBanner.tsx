"use client";

import { Sparkles } from "lucide-react";
import { useSeasonalExperience } from "@/components/seasonal/SeasonalProvider";

export function SeasonalBanner() {
  const { experience, currentYear } = useSeasonalExperience();

  if (experience.id === "normal") return null;

  return (
    <div
      className={`seasonal-announcement seasonal-announcement--${experience.id}`}
      role="status"
      aria-label={`${experience.displayName} greeting from Juice Master`}
    >
      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{experience.announcement}</span>
      {experience.id === "new-year" && (
        <span className="seasonal-announcement-year">{currentYear}</span>
      )}
      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
    </div>
  );
}
