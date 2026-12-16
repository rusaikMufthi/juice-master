import type { SeasonalExperienceId } from "@/lib/seasonal/seasonal-types";

function ChristmasTree({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? "seasonal-tree seasonal-tree--small" : "seasonal-tree"}
      viewBox="0 0 72 104"
      fill="none"
    >
      <path d="m36 3 6 9h-4l8 11h-5l11 15H20l11-15h-5l8-11h-4l6-9Z" fill="#14532D" />
      <path d="m36 25 6 9h-4l8 11H26l8-11h-4l6-9Z" fill="#1C6A3A" />
      <path d="M32 47h8v15h-8z" fill="#75502F" />
      <path d="m36 0 2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.5 5-.7L36 0Z" fill="#D4AF37" />
      <circle cx="29" cy="27" r="2.5" fill="#C62828" />
      <circle cx="40" cy="38" r="2.5" fill="#D4AF37" />
      <circle cx="31" cy="48" r="2.5" fill="#FFF9E8" />
      <path d="M21 63h30l8 6H13l8-6Z" fill="#D4AF37" />
    </svg>
  );
}

function Crescent() {
  return (
    <svg viewBox="0 0 72 72" fill="none">
      <path
        d="M46 8a27 27 0 1 0 18 42A29 29 0 0 1 46 8Z"
        fill="currentColor"
      />
      <path
        d="m56 5 2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5-3.6-3.5 5-.7L56 5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Lantern() {
  return (
    <svg viewBox="0 0 44 74" fill="none">
      <path d="M22 1v10m-9 0h18l-3 8H16l-3-8Z" stroke="currentColor" strokeWidth="2" />
      <path d="M15 19h14l4 10v23l-11 13-11-13V29l4-10Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2" />
      <path d="M16 28h12v24l-6 7-6-7V28Z" fill="currentColor" fillOpacity=".32" />
      <path d="M22 65v8m-4 0h8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function AvuruduLamp() {
  return (
    <svg viewBox="0 0 104 82" fill="none">
      <path d="M52 5c-8 9-5 15 0 18 5-3 8-9 0-18Z" fill="#FF8C24" />
      <path d="M52 15c-5 6-3 10 0 12 3-2 5-6 0-12Z" fill="#FFD600" />
      <path d="M49 28h6v10h-6z" fill="#8B5E34" />
      <path d="M19 48c0 12 14 23 33 23s33-11 33-23H19Z" fill="#D4AF37" stroke="#8B5E34" strokeWidth="3" />
      <path d="M12 48h80M27 71h50M38 77h28" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" />
      <path d="M29 52c4 8 12 12 23 12s19-4 23-12" stroke="#FFF9E8" strokeWidth="2" />
    </svg>
  );
}

export function SeasonalHeroArtwork({
  experienceId,
}: {
  experienceId: SeasonalExperienceId;
}) {
  if (experienceId === "normal") return null;

  return (
    <div
      aria-hidden="true"
      className={`seasonal-hero-art seasonal-hero-art--${experienceId}`}
    >
      {experienceId === "christmas" && (
        <>
          <ChristmasTree />
          <ChristmasTree small />
          <span className="seasonal-wreath">
            <span />
            <span />
            <span />
          </span>
          <span className="seasonal-hero-ornament seasonal-hero-ornament--one" />
          <span className="seasonal-hero-ornament seasonal-hero-ornament--two" />
        </>
      )}
      {experienceId === "new-year" && (
        <>
          <span className="seasonal-hero-firework seasonal-hero-firework--one" />
          <span className="seasonal-hero-firework seasonal-hero-firework--two" />
          <span className="seasonal-hero-firework seasonal-hero-firework--three" />
          <span className="seasonal-hero-year">CHEERS</span>
        </>
      )}
      {experienceId === "valentines" && (
        <>
          <svg className="seasonal-hero-heart seasonal-hero-heart--one" viewBox="0 0 40 40" fill="currentColor">
            <path d="M20 36S3 25 3 13a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23Z" />
          </svg>
          <svg className="seasonal-hero-heart seasonal-hero-heart--two" viewBox="0 0 40 40" fill="currentColor">
            <path d="M20 36S3 25 3 13a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 23-17 23Z" />
          </svg>
        </>
      )}
      {(experienceId === "ramadan" ||
        experienceId === "eid-al-fitr" ||
        experienceId === "eid-al-adha") && (
        <>
          <div className="seasonal-hero-crescent">
            <Crescent />
          </div>
          <div className="seasonal-hero-lantern seasonal-hero-lantern--one">
            <Lantern />
          </div>
          <div className="seasonal-hero-lantern seasonal-hero-lantern--two">
            <Lantern />
          </div>
          <span className="seasonal-hero-star seasonal-hero-star--one">✦</span>
          <span className="seasonal-hero-star seasonal-hero-star--two">✦</span>
        </>
      )}
      {experienceId === "avurudu" && (
        <>
          <div className="seasonal-hero-lamp">
            <AvuruduLamp />
          </div>
          <span className="seasonal-raban" />
          <span className="seasonal-kokis seasonal-kokis--one" />
          <span className="seasonal-kokis seasonal-kokis--two" />
        </>
      )}
    </div>
  );
}
