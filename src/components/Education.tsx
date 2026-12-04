"use client";

import { Award, GraduationCap } from "lucide-react";
import { certification, profile, projects } from "@/lib/data";
import { MaskText, Reveal, SectionLabel } from "./motion";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel index="04" label="Education & Credentials" />

        <h2 className="mb-16 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] md:mb-24">
          <MaskText lines={["Always learning,", "always building."]} />
        </h2>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* ---------------- Education ---------------- */}
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap size={20} className="text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Education</h3>
            </div>
            <div className="relative border-l border-line pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-paper"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Expected graduation · {profile.education.graduation}
              </p>
              <h4 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {profile.education.school}
              </h4>
              <p className="mt-2 text-lg text-ink-soft">{profile.education.degree}</p>
              <p className="mt-6 inline-flex items-center rounded-full border border-line px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {profile.education.short}
              </p>
            </div>
          </Reveal>

          {/* ---------------- Experience & certifications ---------------- */}
          <Reveal delay={0.12}>
            <div className="mb-8 flex items-center gap-3">
              <Award size={20} className="text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Experience &amp; Certifications
              </h3>
            </div>

            <div className="relative border-l border-line pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-ink ring-4 ring-paper"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Certification
              </p>
              <h4 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {certification.name}
              </h4>
              <p className="mt-2 text-lg text-ink-soft">Issued by {certification.issuer}</p>
            </div>

            <div className="relative mt-10 border-l border-line pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border border-ink/40 bg-paper ring-4 ring-paper"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Hands-on experience
              </p>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                Learning by shipping: {projects.map((p) => p.title).join(", ").replace(/, ([^,]*)$/, " and $1")}{" "}
                — each one a chance to practise real-world web and AI development.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
