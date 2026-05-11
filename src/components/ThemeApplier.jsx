import { useEffect } from "react";
import { useContentSlice } from "../store/contentStore.js";

/**
 * Injects user-edited theme tokens as CSS custom properties on :root.
 * Renders nothing — side-effect only.
 */
export function ThemeApplier() {
  const theme = useContentSlice((s) => s.theme);

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--paper",     theme.paper);
    r.setProperty("--bone",      theme.bone);
    r.setProperty("--ink",       theme.ink);
    r.setProperty("--club",      theme.club);
    r.setProperty("--club-deep", theme.clubDeep);
    r.setProperty("--flame",     theme.flame);
    r.setProperty("--newsprint", theme.newsprint);
  }, [theme]);

  return null;
}
