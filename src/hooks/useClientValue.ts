"use client";

import { useSyncExternalStore } from "react";

// Hooks for values that only exist in the browser (window, matchMedia,
// localStorage). They render the server value during SSR and hydration,
// then switch to the real browser value — the same result as the old
// "useEffect(() => setX(readBrowserValue()), [])" pattern, without the
// extra synchronous setState inside an effect.

const subscribeNoop = () => () => {};

/** false during SSR and hydration, true once running on the client. */
export function useIsClient(): boolean {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

/** Live result of window.matchMedia(query); false on the server. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * True when the heavy decorative sketches should run: not on a narrow
 * (< 768px) viewport and not when the user prefers reduced motion.
 * False on the server.
 */
export function useRichMotion(): boolean {
  const isClient = useIsClient();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const narrow = useMediaQuery("(max-width: 767px)");
  return isClient && !reduced && !narrow;
}

/**
 * A browser-only snapshot read once per render, with a server fallback.
 * `read` must return a primitive (string/number/boolean) so React can
 * compare snapshots.
 */
export function useClientSnapshot<T extends string | number | boolean>(
  read: () => T,
  serverValue: T,
): T {
  return useSyncExternalStore(subscribeNoop, read, () => serverValue);
}
