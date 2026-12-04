"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Current year without reading the clock during prerender (Cache Components
 * disallows that). The server snapshot is a fixed fallback; the client swaps in
 * the real year after hydration without a mismatch.
 */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
