export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "quantro-theme";

/** Colour of the phone browser's top bar in each theme. */
export const THEME_COLOR: Record<Theme, string> = { light: "#F5F1EA", dark: "#0C1A40" };

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function syncThemeColor() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const color = THEME_COLOR[readTheme()];
  if (meta && meta.content !== color) meta.content = color;
}

/** Applies the theme the visitor picked and remembers it for the next visit. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  syncThemeColor();
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}
