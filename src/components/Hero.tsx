"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/lib/data";
import { EASE, MaskText } from "./motion";
import SceneLoader from "./hero/SceneLoader";

function FloatChip({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute z-10 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: EASE }}
    >
      <div
        className="float-y flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink shadow-[0_8px_24px_-12px_rgba(20,20,20,0.25)]"
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  const [role, focus] = profile.title.split(" | ");

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate overflow-hidden pt-20 md:pt-0"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-2 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:pb-12">
        {/* ---------- Copy ---------- */}
        <motion.div
          style={{ y: textY, opacity: fade }}
          className="order-2 pt-2 lg:order-1 lg:col-span-7 lg:pt-16"
        >
          <motion.p
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-[0.16em] text-muted sm:text-[13px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
          >
            <span>{role}</span>
            <span aria-hidden="true" className="h-3 w-px bg-accent" />
            <span className="text-accent">{focus}</span>
          </motion.p>

          <h1 className="font-display text-[clamp(3.4rem,9.4vw,8rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
            <MaskText lines={["Muhammad", "Saim"]} immediate delay={0.15} stagger={0.12} />
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8, ease: EASE }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
          >
            <a
              href="#work"
              className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-8 text-base font-medium text-paper"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-y-100"
              />
              <span className="relative">Explore My Work</span>
              <ArrowDown
                size={18}
                className="relative transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="#connect"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-ink/20 px-8 text-base font-medium transition-colors duration-300 hover:border-ink hover:bg-surface"
            >
              Let&apos;s Connect
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          <motion.dl
            className="mt-14 hidden grid-cols-3 gap-8 border-t border-line pt-6 sm:grid lg:max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.8 }}
          >
            {[
              ["Studying", "BS Computer Science"],
              ["University", profile.education.school],
              ["Graduating", `${profile.education.graduation} (expected)`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{k}</dt>
                <dd className="mt-1 text-sm font-medium leading-snug">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* ---------- 3D scene ---------- */}
        <motion.div
          style={{ y: sceneY }}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <div className="relative mx-auto h-[300px] w-full max-w-[460px] sm:h-[420px] lg:h-[640px] lg:max-w-none">
            {/* soft ground shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-[14%] left-1/2 h-8 w-[50%] -translate-x-1/2 rounded-[100%] bg-ink/15 blur-2xl lg:bottom-[21%]"
            />
            <SceneLoader />
            <FloatChip className="left-[2%] top-[14%] sm:left-[4%]" delay={1.1}>
              <span className="text-accent">&lt;/&gt;</span> Web Apps
            </FloatChip>
            <FloatChip className="bottom-[16%] right-[2%] sm:right-[4%]" delay={1.4}>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> AI Solutions
            </FloatChip>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
