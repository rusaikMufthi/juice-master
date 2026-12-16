"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getSeasonalTheme,
  type SeasonalTheme,
} from "@/lib/seasonal-theme";

const SeasonalThemeContext = createContext<SeasonalTheme>("normal");

export function SeasonalThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<SeasonalTheme>("normal");

  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = getSeasonalTheme();
      document.documentElement.dataset.seasonalTheme = currentTheme;
      setTheme(currentTheme);
    };

    const updateWhenVisible = () => {
      if (document.visibilityState === "visible") updateTheme();
    };

    updateTheme();
    const intervalId = window.setInterval(updateTheme, 60_000);
    document.addEventListener("visibilitychange", updateWhenVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", updateWhenVisible);
      delete document.documentElement.dataset.seasonalTheme;
    };
  }, []);

  return (
    <SeasonalThemeContext.Provider value={theme}>
      {children}
    </SeasonalThemeContext.Provider>
  );
}

export function useSeasonalTheme() {
  return useContext(SeasonalThemeContext);
}
