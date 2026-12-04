"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { EASE, MaskText, Reveal, SectionLabel } from "./motion";
import { AuraMockup, CmsMockup, Fit, TufMockup, type TufView } from "./projects/Mockups";
import TiltFrame from "./projects/TiltFrame";

/* ------------------------------------------------------------------ */
/* Index list with a cursor-following preview                          */
/* (pattern adapted from Magic MCP's "Project Showcase")               */
/* ------------------------------------------------------------------ */

function PreviewMockup({ id }: { id: Project["id"] }) {
  if (id === "news-cms") return <CmsMockup />;
  if (id === "tuf-gpt") return <TufMockup view="chat" />;
  return <AuraMockup />;
}

function ProjectIndex() {
  const [active, setActive] = useState<Project["id"] | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26, mass: 0.6 });

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 28);
    y.set(e.clientY - 110);
  };

  return (
    <div onPointerMove={track} onPointerLeave={() => setActive(null)} className="mb-20 md:mb-28">
      <ul className="border-t border-ink/15">
        {projects.map((p) => (
          <li key={p.id} className="border-b border-ink/15">
            <a
              href={`#work-${p.id}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.id)}
              onFocus={() => setActive(null)}
              className="group flex items-center gap-4 py-5 sm:gap-8 sm:py-7"
            >
              <span className="font-mono text-xs tabular-nums text-muted">{p.index}</span>
              <span className="flex-1 font-display text-2xl font-medium tracking-tight transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-3 sm:text-4xl lg:text-5xl">
                {p.title}
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:block">
                {p.category}
              </span>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Floating preview — desktop mouse only */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[320px] md:block"
        style={{ x, y }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-24px_rgba(20,20,20,0.45)]">
          <Fit>
            <AnimatePresence initial={false}>
              {projects.map(
                (p) =>
                  p.id === active && (
                    <motion.div
                      key={p.id}
                      className="absolute inset-0"
                      initial={{ opacity: 0, filter: "blur(8px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <PreviewMockup id={p.id} />
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
          </Fit>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full project panels (stack on scroll on large screens)              */
/* ------------------------------------------------------------------ */

function TechTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies and labels">
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-full border border-ink/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft transition-colors duration-300 hover:border-accent hover:bg-accent-soft hover:text-accent"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectPanel({ project, i }: { project: Project; i: number }) {
  const [view, setView] = useState<TufView>("chat");
  const reverse = i % 2 === 1;

  const visual =
    project.id === "news-cms" ? (
      <CmsMockup />
    ) : project.id === "tuf-gpt" ? (
      <TufMockup view={view} />
    ) : (
      <AuraMockup />
    );

  const floating =
    project.id === "aura-store" ? (
      <span className="absolute -right-3 bottom-10 rounded-full bg-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white shadow-lg sm:-right-6">
        Live now
      </span>
    ) : project.id === "tuf-gpt" ? (
      <span className="absolute -left-3 bottom-10 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink shadow-lg sm:-left-6">
        AI · RAG
      </span>
    ) : (
      <span className="absolute -right-3 bottom-10 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink shadow-lg sm:-right-6">
        Web · CMS
      </span>
    );

  return (
    <div
      id={`work-${project.id}`}
      className="scroll-mt-24 lg:sticky"
      style={{ top: `calc(5.5rem + ${i * 14}px)` }}
    >
      <motion.article
        className="relative grid gap-10 rounded-[28px] border border-line bg-surface p-6 sm:p-10 lg:min-h-[560px] lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className={`relative lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
          {/* outlined index numeral — inline so it never collides with content */}
          <span
            aria-hidden="true"
            className="mb-4 block select-none font-display text-[clamp(4.5rem,9vw,7rem)] font-semibold leading-[0.85] text-transparent"
            style={{ WebkitTextStroke: "1.5px var(--accent)" }}
          >
            {project.index}
          </span>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Project {project.index} — {project.category}
          </p>
          <h3 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">{project.description}</p>

          <div className="mt-8">
            <TechTags tags={project.tags} />
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="group relative mt-10 inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-accent px-8 text-base font-medium text-white"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100"
              />
              <span className="relative">Live Demo</span>
              <ExternalLink
                size={18}
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {project.id === "tuf-gpt" && (
            <div
              role="tablist"
              aria-label="TUF GPT preview"
              className="mt-10 inline-flex rounded-full border border-line bg-paper p-1"
            >
              {(
                [
                  ["chat", "Interface"],
                  ["pipeline", "How it works"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={view === key}
                  onClick={() => setView(key)}
                  className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors duration-300 ${
                    view === key ? "text-white" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {view === key && (
                    <motion.span
                      layoutId="tuf-tab"
                      className="absolute inset-0 -z-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`relative lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
          <TiltFrame floating={floating}>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                data-cursor="Live Demo"
                className="block"
              >
                <Fit>{visual}</Fit>
              </a>
            ) : (
              <Fit>{visual}</Fit>
            )}
          </TiltFrame>
          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Illustrative preview
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      id="work"
      ref={ref}
      className="relative scroll-mt-16 rounded-t-[2.5rem] bg-paper-deep pb-24 pt-24 md:rounded-t-[4rem] md:pb-40 md:pt-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel index="03" label="Featured Projects" />

        <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] lg:col-span-8">
            <MaskText lines={["Selected work,", "built end to end."]} />
          </h2>
          <Reveal className="self-end lg:col-span-4" delay={0.15}>
            <p className="text-lg text-ink-soft">
              A newsroom CMS, a university AI assistant and a live online store — three projects across
              the web and AI sides of what I do.
            </p>
          </Reveal>
        </div>

        <ProjectIndex />

        <div className="flex flex-col gap-10 lg:gap-16">
          {projects.map((p, i) => (
            <ProjectPanel key={p.id} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
