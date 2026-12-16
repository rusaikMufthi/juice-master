"use client";

import { useSeasonalExperience } from "@/components/seasonal/SeasonalProvider";

export function SeasonalFooterAccent() {
  const { experience } = useSeasonalExperience();

  if (experience.id === "normal") return null;

  return (
    <div
      aria-hidden="true"
      className={`seasonal-footer-accent seasonal-footer-accent--${experience.id}`}
    >
      {experience.id === "christmas" && (
        <svg viewBox="0 0 64 84" fill="none">
          <path d="m32 3 6 9h-4l8 10h-5l10 14H17l10-14h-5l8-10h-4l6-9Z" fill="#14532D" />
          <path d="M29 36h6v12h-6z" fill="#8B5E34" />
          <path d="m32 0 2 4 5 1-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8L25 5l5-1 2-4Z" fill="#D4AF37" />
          <circle cx="27" cy="27" r="2" fill="#C62828" />
          <circle cx="37" cy="34" r="2" fill="#D4AF37" />
          <path d="M18 51h28l8 6H10l8-6Z" fill="#D4AF37" />
        </svg>
      )}
      {experience.id === "new-year" && <span>✦ {experience.displayName} ✦</span>}
      {experience.id === "valentines" && <span className="seasonal-footer-heart">♥</span>}
      {(experience.id === "ramadan" ||
        experience.id === "eid-al-fitr" ||
        experience.id === "eid-al-adha") && <span>☾ ✦</span>}
      {experience.id === "avurudu" && <span>✦ HAPPY AVURUDU ✦</span>}
    </div>
  );
}
