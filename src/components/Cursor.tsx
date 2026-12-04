"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type Mode = "idle" | "link" | "label";

/**
 * Two-part cursor: an exact-tracking dot plus a spring-following ring.
 * - Hovering links/buttons grows the ring.
 * - Hovering any element with data-cursor="Text" turns the ring into a labelled pill.
 * - Disabled on touch / coarse pointers and when reduced motion is requested.
 *
 * Pattern adapted from Magic MCP's "Custom Cursor" (spring follow + morph on hover).
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const evaluate = () => setEnabled(fine.matches && !reduced.matches);
    evaluate();
    fine.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);
    return () => {
      fine.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      const labelled = el?.closest<HTMLElement>("[data-cursor]");
      if (labelled && labelled.dataset.cursor) {
        setLabel(labelled.dataset.cursor);
        setMode("label");
        return;
      }
      if (el?.closest("a, button, [role='button'], summary")) {
        setMode("link");
        return;
      }
      setMode("idle");
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ring =
    mode === "label"
      ? {
          width: 88,
          height: 88,
          backgroundColor: "rgba(29,78,216,1)",
          borderColor: "rgba(29,78,216,1)",
        }
      : mode === "link"
        ? {
            width: 56,
            height: 56,
            backgroundColor: "rgba(29,78,216,0.12)",
            borderColor: "rgba(29,78,216,0.9)",
          }
        : {
            width: 32,
            height: 32,
            backgroundColor: "rgba(29,78,216,0)",
            borderColor: "rgba(20,20,20,0.55)",
          };

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          ...ring,
          scale: pressed ? 0.88 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white"
          animate={{ opacity: mode === "label" ? 1 : 0, scale: mode === "label" ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
        >
          {label}
        </motion.span>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && mode !== "label" ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
