"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { skillGroups, type SkillGroup } from "@/lib/data";
import { EASE, Reveal, SectionLabel, MaskText } from "./motion";

/**
 * Each group is a vertical "layer line" that fills as you scroll past it,
 * with every skill as a node on the line. It reads as a stack/pipeline rather
 * than a wall of badges — and deliberately shows NO proficiency levels.
 */
function LayerLine({ group }: { group: SkillGroup }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {group.id === "web" ? "Build" : "Think"}
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {group.title}
          </h3>
        </div>
        <p className="hidden max-w-[14rem] text-right text-sm text-muted sm:block">{group.kicker}</p>
      </div>

      <div className="relative">
        {/* track + progress fill */}
        <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-4 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-4 left-[7px] top-4 w-px origin-top bg-accent"
          style={{ scaleY: fill }}
        />

        <ol ref={ref} className="relative">
          {group.items.map((item, i) => (
            <motion.li
              key={item.name}
              className="group relative"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
            >
              <div className="flex items-center gap-6 border-b border-line/70 py-4 pl-9 transition-colors duration-300 group-hover:border-ink/30">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-[15px] w-[15px] -translate-y-1/2 rounded-full border border-line bg-paper transition-all duration-300 group-hover:scale-125 group-hover:border-accent group-hover:bg-accent"
                />
                <span className="font-mono text-[11px] tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-xl font-medium leading-snug tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                  {item.name}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 group-hover:text-accent sm:block">
                  {item.layer}
                </span>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel index="02" label="Technical Skills" />

        <div className="mb-16 grid gap-6 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] lg:col-span-8">
            <MaskText lines={["Two disciplines,", "one way of building."]} />
          </h2>
          <Reveal className="self-end lg:col-span-4" delay={0.15}>
            <p className="text-lg text-ink-soft">
              Solid web fundamentals on one side, practical AI tooling on the other, and a habit of
              connecting the two.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {skillGroups.map((group) => (
            <LayerLine key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
