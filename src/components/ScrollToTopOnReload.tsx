"use client";

import { useEffect } from "react";

export default function ScrollToTopOnReload() {
  useEffect(() => {
    const [entry] = performance.getEntriesByType("navigation");
    const navEntry = entry as PerformanceNavigationTiming | undefined;

    if (navEntry?.type === "reload") {
      window.scrollTo(0, 0);
    }
  }, []);

  return null;
}
