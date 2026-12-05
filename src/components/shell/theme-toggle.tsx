"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { useStudy } from "@/lib/store/store";
import type { Settings } from "@/lib/store/types";

type Theme = Settings["theme"];
const ORDER: Theme[] = ["system", "light", "dark"];
const LABEL: Record<Theme, string> = { system: "System", light: "Light", dark: "Dark" };

export function useThemeCycle() {
  const theme = useStudy((s) => s.settings.theme);
  const updateSettings = useStudy((s) => s.updateSettings);
  const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]!;
  return { theme, next, cycle: () => updateSettings({ theme: next }) };
}

export function ThemeToggle() {
  const { theme, next, cycle } = useThemeCycle();
  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  return (
    <Tooltip content={`Theme: ${LABEL[theme]}. Switch to ${LABEL[next].toLowerCase()}`}>
      <Button variant="ghost" size="icon" onClick={cycle} aria-label={`Theme: ${LABEL[theme]}. Switch to ${LABEL[next].toLowerCase()}`}>
        <Icon />
      </Button>
    </Tooltip>
  );
}
