"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { socials } from "@/lib/data";
import { EASE, MaskText, SectionLabel } from "./motion";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";
import Year from "./Year";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  email: Mail,
} as const;

export default function Contact() {
  return (
    <section id="connect" className="relative scroll-mt-16 rounded-t-[2.5rem] bg-paper-deep pb-16 pt-24 md:rounded-t-[4rem] md:pb-20 md:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel index="05" label="Let's Connect" />

        <h2 className="font-display text-[clamp(3rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          <MaskText lines={["Let's build", "something good."]} />
        </h2>
        <p className="mt-8 max-w-xl text-lg text-ink-soft sm:text-xl">
          Open to conversations about web development, AI projects and ideas worth building. The best way
          to reach me is through any of these.
        </p>

        <ul className="mt-16 border-t border-ink/15 md:mt-24">
          {socials.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <motion.li
                key={s.id}
                className="border-b border-ink/15"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.07 }}
              >
                <a
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-cursor={s.id === "email" ? "Email" : "Visit"}
                  className="group relative flex items-center gap-5 overflow-hidden py-6 sm:gap-8 sm:py-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-y-100"
                  />
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/15 bg-surface text-ink transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/10 group-hover:text-white sm:h-14 sm:w-14">
                    <Icon width={22} height={22} {...({} as object)} />
                  </span>
                  <span className="relative flex-1 min-w-0">
                    <span className="block font-display text-3xl font-medium tracking-tight transition-all duration-500 ease-[var(--ease-out)] group-hover:translate-x-3 group-hover:text-white sm:text-5xl">
                      {s.label}
                    </span>
                    <span className="mt-1 block truncate font-mono text-xs text-muted transition-colors duration-300 group-hover:translate-x-3 group-hover:text-white/80 sm:text-sm">
                      {s.handle}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={30}
                    aria-hidden="true"
                    className="relative shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                  {s.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </motion.li>
            );
          })}
        </ul>

        <footer className="mt-16 flex flex-col gap-6 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            © <Year /> Muhammad Saim
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Designed &amp; built with Next.js
          </p>
          <a
            href="#top"
            className="font-mono text-xs uppercase tracking-[0.16em] text-ink underline-offset-4 hover:text-accent hover:underline"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
