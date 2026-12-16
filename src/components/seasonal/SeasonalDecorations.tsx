"use client";

import { useEffect, useState } from "react";
import { useSeasonalExperience } from "@/components/seasonal/SeasonalProvider";

function Snowflake() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2v20M3.34 7l17.32 10M20.66 7 3.34 17M8.5 4l3.5 2 3.5-2M8.5 20l3.5-2 3.5 2M4.6 9.2l3.7-.3 1-3.5M14.7 18.6l1-3.5 3.7-.3M19.4 9.2l-3.7-.3-1-3.5M9.3 18.6l-1-3.5-3.7-.3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function SeasonalDecorations() {
  const { experience } = useSeasonalExperience();
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const updateVisibility = () => {
      const visible = document.visibilityState === "visible";
      setPageVisible(visible);
      if (visible) {
        delete document.documentElement.dataset.seasonalPageHidden;
      } else {
        document.documentElement.dataset.seasonalPageHidden = "true";
      }
    };
    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      delete document.documentElement.dataset.seasonalPageHidden;
    };
  }, []);

  if (experience.id === "normal") return null;

  const decorations = experience.decorations;
  const particleCount = decorations.includes("snowfall")
    ? 18
    : decorations.includes("confetti") ||
        decorations.includes("hearts") ||
        decorations.includes("avurudu-pattern")
      ? 12
      : 0;

  return (
    <div
      aria-hidden="true"
      className={`seasonal-atmosphere${pageVisible ? "" : " seasonal-atmosphere--paused"}`}
      data-seasonal-effect={experience.id}
    >
      {decorations.includes("snowfall") && (
        <div className="seasonal-particle-group">
          {Array.from({ length: particleCount }, (_, index) => (
            <span className="seasonal-particle seasonal-snowflake" key={index}>
              <Snowflake />
            </span>
          ))}
        </div>
      )}
      {decorations.includes("confetti") && (
        <div className="seasonal-particle-group">
          {Array.from({ length: particleCount }, (_, index) => (
            <span className="seasonal-particle seasonal-confetti" key={index} />
          ))}
        </div>
      )}
      {decorations.includes("fireworks") && (
        <div className="seasonal-particle-group">
          {Array.from({ length: 3 }, (_, index) => (
            <span className="seasonal-firework" key={index} />
          ))}
        </div>
      )}
      {decorations.includes("hearts") && (
        <div className="seasonal-particle-group">
          {Array.from({ length: 7 }, (_, index) => (
            <span className="seasonal-particle seasonal-heart" key={index}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21s-8.5-5.3-8.5-12A4.5 4.5 0 0 1 12 6.2 4.5 4.5 0 0 1 20.5 9c0 6.7-8.5 12-8.5 12Z" />
              </svg>
            </span>
          ))}
        </div>
      )}
      {decorations.includes("rose-petals") && (
        <div className="seasonal-particle-group">
          {Array.from({ length: 8 }, (_, index) => (
            <span className="seasonal-particle seasonal-rose-petal" key={index} />
          ))}
        </div>
      )}
      {(decorations.includes("eid-stars") ||
        decorations.includes("avurudu-pattern")) && (
        <div className="seasonal-particle-group">
          {Array.from({ length: 7 }, (_, index) => (
            <span className="seasonal-particle seasonal-star" key={index}>
              ✦
            </span>
          ))}
        </div>
      )}
      {(decorations.includes("ramadan-lanterns") ||
        decorations.includes("avurudu-lamps")) && (
        <div className="seasonal-edge-lanterns">
          <span className="seasonal-edge-lantern seasonal-edge-lantern--left" />
          <span className="seasonal-edge-lantern seasonal-edge-lantern--right" />
        </div>
      )}
    </div>
  );
}
