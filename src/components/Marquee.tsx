import { marqueeWords } from "@/lib/data";

/**
 * Hero → About transition band. Pure CSS animation (no JS, no layout cost),
 * duplicated once so the -50% loop is seamless. Decorative, so hidden from AT.
 */
export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden border-y border-line bg-paper-deep py-5"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {row.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-10">
                <span className="font-display text-2xl font-medium tracking-tight text-ink/80 sm:text-3xl">
                  {word}
                </span>
                <span className="h-2 w-2 rotate-45 bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
