"use client";

import { useState, useEffect } from "react";

interface ScrollState {
  scrollY: number;
  isScrolled: boolean; // true when scrolled past threshold (used for header bg)
}

/**
 * Returns the current scroll position and whether the user has scrolled
 * past a threshold. Used to transition the header from transparent → opaque.
 *
 * Performance notes:
 * - `{ passive: true }` tells the browser we won't call preventDefault(),
 *   allowing it to handle the scroll on a separate compositor thread.
 * - requestAnimationFrame throttles the state update to once per frame (60fps),
 *   preventing excess React re-renders during fast scrolling.
 */
export function useScrollPosition(threshold: number = 80): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY: 0,
    isScrolled: false,
  });

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setState({ scrollY: y, isScrolled: y > threshold });
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return state;
}
