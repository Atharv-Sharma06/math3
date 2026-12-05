"use client";

import { useEffect, useState } from "react";

/** True when the OS asks for reduced motion OR the user turned it on in Settings. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const update = () => setReduced(mq.matches || root.classList.contains("reduce-motion"));
    update();
    mq.addEventListener("change", update);
    const obs = new MutationObserver(update);
    obs.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mq.removeEventListener("change", update);
      obs.disconnect();
    };
  }, []);
  return reduced;
}
