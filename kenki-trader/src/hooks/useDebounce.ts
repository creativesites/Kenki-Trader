"use client";

import { useState, useEffect } from "react";

/**
 * Delays updating the returned value until the input hasn't changed
 * for `delay` milliseconds. Used in SearchBar to avoid firing a
 * Supabase query on every keystroke.
 *
 * The cleanup function (clearTimeout) is critical: without it, a fast
 * typist could trigger the old timeout after unmount, causing a state
 * update on an unmounted component.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // cleanup on next render or unmount
  }, [value, delay]);

  return debouncedValue;
}
