import { useEffect } from "react";
import { usePreferences } from "../lib/backend";
import { useStore } from "../lib/store";

/**
 * Reads preferences from the backend (or Zustand fallback),
 * applies dark mode class on <html> and accent color CSS variable.
 */
export function useTheme() {
  const { data: prefs } = usePreferences();
  const {
    darkMode,
    accentColor,
    setDarkMode,
    setAccentColor,
    setCurrencySymbol,
  } = useStore();

  // Sync backend prefs → local store once loaded
  useEffect(() => {
    if (!prefs) return;
    setDarkMode(prefs.darkMode);
    setAccentColor(prefs.accentColor);
    setCurrencySymbol(prefs.currencySymbol);
  }, [prefs, setDarkMode, setAccentColor, setCurrencySymbol]);

  // Apply dark mode class to <html>
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
      html.setAttribute("data-color-scheme", "dark");
      html.style.colorScheme = "dark";
    } else {
      html.classList.remove("dark");
      html.removeAttribute("data-color-scheme");
      html.style.colorScheme = "light";
    }
  }, [darkMode]);

  // Apply accent color CSS variable (hue for OKLCH)
  useEffect(() => {
    const hue = accentColor || "142";
    document.documentElement.style.setProperty("--accent-hue", hue);
    // Override primary/accent hue tokens dynamically
    document.documentElement.style.setProperty(
      "--primary",
      darkMode ? `0.65 0.2 ${hue}` : `0.38 0.15 ${hue}`,
    );
    document.documentElement.style.setProperty(
      "--accent",
      darkMode ? `0.72 0.18 ${hue}` : `0.65 0.2 ${hue}`,
    );
    document.documentElement.style.setProperty(
      "--ring",
      darkMode ? `0.72 0.18 ${hue}` : `0.38 0.15 ${hue}`,
    );
  }, [accentColor, darkMode]);

  return { darkMode, accentColor };
}
