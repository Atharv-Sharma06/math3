"use client";

import { useEffect, useState } from "react";

export interface SceneColors {
  accent: string;
  fg: string;
  fg2: string;
  muted: string;
  border: string;
  surface: string;
  success: string;
  warning: string;
  danger: string;
}

// Neutral placeholders used only until the CSS variables can be read.
const NEUTRAL = "#808080";
const FALLBACK: SceneColors = {
  accent: NEUTRAL,
  fg: NEUTRAL,
  fg2: NEUTRAL,
  muted: NEUTRAL,
  border: NEUTRAL,
  surface: NEUTRAL,
  success: NEUTRAL,
  warning: NEUTRAL,
  danger: NEUTRAL,
};

function read(): SceneColors {
  const cs = getComputedStyle(document.documentElement);
  const get = (name: string) => cs.getPropertyValue(name).trim() || NEUTRAL;
  return {
    accent: get("--accent"),
    fg: get("--fg"),
    fg2: get("--fg-2"),
    muted: get("--muted"),
    border: get("--border-strong"),
    surface: get("--surface"),
    success: get("--success"),
    warning: get("--warning"),
    danger: get("--danger"),
  };
}

/** Theme colors from the CSS variables, refreshed when the light/dark theme changes. */
export function useSceneColors(): SceneColors {
  const [colors, setColors] = useState<SceneColors>(FALLBACK);
  useEffect(() => {
    const update = () => setColors(read());
    update();
    const obs = new MutationObserver(update);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
    const mq = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    mq?.addEventListener?.("change", update);
    return () => {
      obs.disconnect();
      mq?.removeEventListener?.("change", update);
    };
  }, []);
  return colors;
}
