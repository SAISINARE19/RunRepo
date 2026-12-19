import { useEffect, useState } from "react";
import type { ThemeMode } from "../types/theme";

const themeModes: ThemeMode[] = ["light", "dark", "system"];

function getInitialTheme(): ThemeMode {
  const savedTheme = window.localStorage.getItem("reporun-theme");
  return themeModes.includes(savedTheme as ThemeMode)
    ? (savedTheme as ThemeMode)
    : "system";
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [systemPrefersDark, setSystemPrefersDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = (event: MediaQueryListEvent) =>
      setSystemPrefersDark(event.matches);

    preference.addEventListener("change", updateSystemTheme);
    return () => preference.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    const useDarkTheme =
      theme === "dark" || (theme === "system" && systemPrefersDark);
    document.documentElement.classList.toggle("dark", useDarkTheme);
    document.documentElement.style.colorScheme = useDarkTheme
      ? "dark"
      : "light";
    window.localStorage.setItem("reporun-theme", theme);
  }, [theme, systemPrefersDark]);

  return { theme, setTheme };
}
