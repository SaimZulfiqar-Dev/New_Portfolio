"use client";

import dynamic from "next/dynamic";
import HeroFallback from "./HeroFallback";

/**
 * `ssr: false` must live in a Client Component (Next.js requirement).
 * The three.js chunk is only fetched in the browser; until then the static
 * SVG holds the exact same space, so there is no layout shift.
 */
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback className="h-full w-full" />,
});

export default function SceneLoader() {
  return <HeroScene />;
}
