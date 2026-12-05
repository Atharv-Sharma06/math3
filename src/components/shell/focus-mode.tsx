"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface FocusModeValue {
  focus: boolean;
  setFocus: (on: boolean) => void;
  toggleFocus: () => void;
}

const noop: FocusModeValue = { focus: false, setFocus: () => {}, toggleFocus: () => {} };
const FocusModeContext = createContext<FocusModeValue>(noop);

/** When focus mode is on, the shell hides the sidebar and top bar. Esc exits. */
export function FocusModeProvider({ children }: { children: ReactNode }) {
  const [focus, setFocus] = useState(false);
  const toggleFocus = useCallback(() => setFocus((f) => !f), []);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      // Let open dialogs / menus handle their own Escape first.
      if (document.querySelector('[role="dialog"], [role="listbox"][data-state="open"], [role="menu"]')) return;
      setFocus(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus]);

  const value = useMemo(() => ({ focus, setFocus, toggleFocus }), [focus, toggleFocus]);
  return <FocusModeContext.Provider value={value}>{children}</FocusModeContext.Provider>;
}

export function useFocusMode(): FocusModeValue {
  return useContext(FocusModeContext);
}
