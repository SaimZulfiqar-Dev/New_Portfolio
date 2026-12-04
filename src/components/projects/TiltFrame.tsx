"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Pointer-driven 3D tilt with a travelling light sheen, plus depth layers:
 * anything passed as `floating` sits on its own translateZ plane.
 * Mouse-only — touch and reduced-motion users get a calm static frame.
 */
export default function TiltFrame({
  children,
  floating,
  className = "",
}: {
  children: ReactNode;
  floating?: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(30);
  const sheen = useMotionTemplate`radial-gradient(520px circle at ${gx}% ${gy}%, rgba(255,255,255,0.7), rgba(255,255,255,0) 55%)`;

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 9);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(30);
  };

  return (
    <div
      ref={ref}
      className={`group/tilt relative [perspective:1200px] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <motion.div
        className="relative"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        <div className="relative overflow-hidden rounded-[20px] shadow-[0_40px_80px_-32px_rgba(20,20,20,0.35),0_8px_20px_-10px_rgba(20,20,20,0.2)]">
          {children}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: sheen }}
          />
        </div>
        {floating && (
          <div className="pointer-events-none absolute inset-0 [transform:translateZ(60px)]">{floating}</div>
        )}
      </motion.div>
    </div>
  );
}
