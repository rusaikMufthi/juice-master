export type SeasonalExperienceId =
  | "christmas"
  | "new-year"
  | "valentines"
  | "ramadan"
  | "eid-al-fitr"
  | "eid-al-adha"
  | "avurudu"
  | "normal";

export type SeasonalDecoration =
  | "snowfall"
  | "christmas-trees"
  | "ornaments"
  | "fireworks"
  | "confetti"
  | "hearts"
  | "rose-petals"
  | "ramadan-lanterns"
  | "crescent-moon"
  | "eid-stars"
  | "avurudu-lamps"
  | "avurudu-pattern";

export interface SeasonalPalette {
  heroBackground: string;
  foreground: string;
  mutedForeground: string;
  accent: string;
  secondary: string;
  gold: string;
  cta: string;
  ctaHover: string;
  ctaForeground: string;
  bannerBackground: string;
  bannerForeground: string;
  navBackground: string;
  navForeground: string;
  particlePrimary: string;
  particleSecondary: string;
  particleTertiary: string;
}

export interface SeasonalDateRange {
  start: string;
  end: string;
}

export type SeasonalDateRule =
  | {
      type: "annual";
      start: { month: number; day: number };
      end: { month: number; day: number };
    }
  | {
      type: "configured";
      datesByYear: Readonly<Record<string, SeasonalDateRange>>;
    };

export interface SeasonalExperience {
  id: SeasonalExperienceId;
  displayName: string;
  priority: number;
  enabled: boolean;
  dateRule: SeasonalDateRule | null;
  palette: SeasonalPalette;
  announcement: string;
  headline: readonly [string, string];
  supportingText: string;
  description: string;
  image: string;
  imageAlt: string;
  photoCaption: string;
  decorations: readonly SeasonalDecoration[];
}

export interface SeasonalConfig {
  events: readonly SeasonalExperience[];
  dateOverrides: Readonly<Record<string, SeasonalExperienceId>>;
}
