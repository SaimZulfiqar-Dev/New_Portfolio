"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

/** Shared easing + timing tokens so every animation feels related. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { fast: 0.35, base: 0.7, slow: 1.1 } as const;

/** Respects prefers-reduced-motion for every descendant (transforms are skipped). */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/** Fade + rise on scroll into view, once. */
export function Reveal({ delay = 0, y = 24, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: DUR.base, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type MaskTextProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount (hero) instead of on scroll. */
  immediate?: boolean;
};

/**
 * Masked line reveal: each line slides up from behind an overflow clip.
 * Screen readers get the full text once via aria-label.
 */
export function MaskText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: MaskTextProps) {
  const trigger = immediate
    ? { animate: "show" }
    : {
        whileInView: "show",
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  return (
    <motion.span
      className={className}
      aria-label={lines.join(" ")}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      style={{ display: "block" }}
    >
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden="true"
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: DUR.slow, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** A hairline that draws itself in on scroll — used as a section transition. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px origin-left bg-line ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE }}
    />
  );
}

/** Mono "01 — About" style section label with a drawing rule. */
export function SectionLabel({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-4 md:mb-14">
      <span className="font-mono text-xs tracking-[0.18em] text-accent">
        {index}
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <Rule className="flex-1" />
    </div>
  );
}
