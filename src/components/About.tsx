"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionLabel } from "./motion";

const STATEMENT =
  "I build for the web, and increasingly for what comes next: chatbots, retrieval systems and automations powered by language models. I care about clean code, interfaces that feel considered, and ideas that turn into things people can actually use.";

function Word({
  children,
  progress,
  range,
  reduced,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity: reduced ? 1 : opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = STATEMENT.split(" ");

  const facts = [
    ["Focus", "Web applications & AI-powered solutions"],
    ["Studying", "BS Computer Science at TUF"],
    ["Graduating", "2029 (expected)"],
  ];

  return (
    <section id="about" className="relative scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel index="01" label="About" />

        <div className="grid gap-12 lg:grid-cols-12">
          <p
            ref={ref}
            className="font-display text-[clamp(1.75rem,3.9vw,3.4rem)] font-medium leading-[1.14] tracking-[-0.025em] lg:col-span-9"
            aria-label={STATEMENT}
          >
            <span aria-hidden="true">
              {words.map((w, i) => {
                const start = i / words.length;
                const end = Math.min(1, start + 1.8 / words.length);
                return (
                  <Word key={`${w}-${i}`} progress={scrollYProgress} range={[start, end]} reduced={reduced}>
                    {w}
                  </Word>
                );
              })}
            </span>
          </p>

          <Reveal className="lg:col-span-3 lg:pt-3" delay={0.1}>
            <dl className="space-y-6 border-l border-line pl-6">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{k}</dt>
                  <dd className="mt-1 text-[15px] leading-snug text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
