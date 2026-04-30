"use client";

import { useState, useEffect, useRef, type RefObject } from "react";

interface Options {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean; // disconnect after first intersection (default: true)
}

interface Result {
  isIntersecting: boolean;
  hasIntersected: boolean; // stays true after first intersection (for one-shot animations)
}

/**
 * Observe when an element enters the viewport.
 *
 * triggerOnce: true (default) — disconnects the observer after the first
 * intersection, so the animation doesn't re-run on scroll back up.
 * This also improves performance (one less active observer).
 *
 * Used for: scroll-triggered fade-in-up animations, AnimatedCounter trigger.
 */
export function useIntersectionObserver(
  ref: RefObject<Element | null>,
  options: Options = {}
): Result {
  const { threshold = 0.1, rootMargin = "0px", triggerOnce = true } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        const intersecting = entry.isIntersecting;
        setIsIntersecting(intersecting);
        if (intersecting) {
          setHasIntersected(true);
          if (triggerOnce) {
            observerRef.current?.disconnect();
          }
        }
      },
      { threshold, rootMargin }
    );

    observerRef.current.observe(element);

    return () => observerRef.current?.disconnect();
  }, [ref, threshold, rootMargin, triggerOnce]);

  return { isIntersecting, hasIntersected };
}
