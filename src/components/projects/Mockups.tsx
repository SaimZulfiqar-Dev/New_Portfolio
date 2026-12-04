"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Illustrative wireframe mockups. They are deliberately abstract — shapes, not
 * made-up screenshots — so they never claim features the projects don't have.
 * Each is authored at a fixed 640×400 canvas and scaled to fit by <Fit/>.
 */

export const MOCK_W = 640;
export const MOCK_H = 400;

export function Fit({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / MOCK_W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${MOCK_W} / ${MOCK_H}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: MOCK_W,
          height: MOCK_H,
          transform: `scale(${scale ?? 0.5})`,
          opacity: scale === null ? 0 : 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Bar({ w, h = 8, tone = "#e6e2d9", className = "" }: { w: number | string; h?: number; tone?: string; className?: string }) {
  return <div className={`rounded-full ${className}`} style={{ width: w, height: h, background: tone }} />;
}

function Browser({ url, children, live = false }: { url?: string; children: ReactNode; live?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[18px] border border-[#d9d5cb] bg-white">
      <div className="flex h-[42px] shrink-0 items-center gap-3 border-b border-[#ece8df] bg-[#faf8f4] px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0dcd2]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0dcd2]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0dcd2]" />
        </div>
        <div className="flex h-6 flex-1 items-center justify-between rounded-full bg-white px-4 font-mono text-[11px] text-[#6b6b73] ring-1 ring-[#ece8df]">
          {url ? <span className="truncate">{url}</span> : <Bar w={120} h={6} />}
          {live && (
            <span className="ml-3 flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#1d4ed8]">
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inset-0 rounded-full bg-[#1d4ed8]" />
                <span className="relative h-2 w-2 rounded-full bg-[#1d4ed8]" />
              </span>
              Live
            </span>
          )}
        </div>
      </div>
      <div className="relative flex-1">{children}</div>
    </div>
  );
}

/* ---------------------------------------------------------------- 01 · CMS */
export function CmsMockup() {
  const rows = [
    ["#1d4ed8", "#dbe5ff", 190, 110],
    ["#141414", "#e6e2d9", 160, 90],
    ["#1d4ed8", "#dbe5ff", 210, 130],
    ["#141414", "#e6e2d9", 140, 100],
  ] as const;
  return (
    <Browser>
      <div className="flex h-full">
        <aside className="flex w-[132px] shrink-0 flex-col gap-3 border-r border-[#ece8df] bg-[#faf8f4] p-4">
          <div className="mb-2 h-7 w-7 rounded-lg bg-[#141414]" />
          <div className="flex items-center gap-2 rounded-lg bg-[#dbe5ff] px-2.5 py-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#1d4ed8]" />
            <Bar w={52} h={6} tone="#1d4ed8" />
          </div>
          {[64, 48, 58, 40].map((w, i) => (
            <div key={i} className="flex items-center gap-2 px-2.5 py-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#d9d5cb]" />
              <Bar w={w} h={6} />
            </div>
          ))}
        </aside>
        <div className="flex-1 p-5">
          <div className="mb-4 flex items-center justify-between">
            <Bar w={140} h={12} tone="#141414" />
            <div className="h-7 w-[84px] rounded-full bg-[#1d4ed8]" />
          </div>
          <div className="mb-4 flex gap-3">
            <div className="h-[72px] flex-1 rounded-xl bg-[#e8eeff]" />
            <div className="flex w-[150px] flex-col gap-1.5 rounded-xl border border-[#ece8df] p-3">
              <Bar w={90} h={7} tone="#141414" />
              <Bar w={110} h={5} />
              <Bar w={70} h={5} />
              <div className="mt-auto h-4 w-14 rounded-full bg-[#dbe5ff]" />
            </div>
          </div>
          <div className="space-y-2">
            {rows.map(([dot, pill, a, b], i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-[#f0ece3] px-3 py-1.5">
                <span className="h-6 w-6 rounded-md bg-[#efebe2]" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <Bar w={a} h={7} tone="#cfcabf" />
                  <Bar w={b} h={5} />
                </div>
                <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
                <span className="h-5 w-14 rounded-full" style={{ background: pill }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  );
}

/* ------------------------------------------------------------ 02 · TUF GPT */
export type TufView = "chat" | "pipeline";

export function TufMockup({ view = "chat" }: { view?: TufView }) {
  return (
    <Browser>
      <div className="relative h-full">
        <div
          className="absolute inset-0 flex flex-col transition-all duration-500"
          style={{
            opacity: view === "chat" ? 1 : 0,
            transform: view === "chat" ? "none" : "translateY(10px)",
            pointerEvents: "none",
          }}
        >
          <div className="flex items-center gap-3 border-b border-[#ece8df] px-5 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1d4ed8] text-[11px] font-semibold text-white">
              T
            </span>
            <span className="font-display text-[15px] font-semibold text-[#141414]">TUF GPT</span>
            <span className="ml-auto rounded-full bg-[#dbe5ff] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#1d4ed8]">
              RAG
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-3.5 p-5">
            <div className="ml-auto flex w-[250px] flex-col gap-2 rounded-2xl rounded-br-md bg-[#141414] px-4 py-3">
              <Bar w={190} h={6} tone="#7a7a82" />
              <Bar w={120} h={6} tone="#7a7a82" />
            </div>
            <div className="flex w-[360px] flex-col gap-2 rounded-2xl rounded-bl-md bg-[#f1eee7] px-4 py-3.5">
              <Bar w={300} h={6} tone="#cfcabf" />
              <Bar w={330} h={6} tone="#cfcabf" />
              <Bar w={210} h={6} tone="#cfcabf" />
            </div>
            <div className="ml-auto flex w-[200px] flex-col gap-2 rounded-2xl rounded-br-md bg-[#141414] px-4 py-3">
              <Bar w={150} h={6} tone="#7a7a82" />
            </div>
            <div className="flex w-[300px] flex-col gap-2 rounded-2xl rounded-bl-md bg-[#f1eee7] px-4 py-3.5">
              <Bar w={250} h={6} tone="#cfcabf" />
              <Bar w={180} h={6} tone="#cfcabf" />
            </div>
          </div>
          <div className="m-4 mt-0 flex h-11 items-center gap-3 rounded-full border border-[#e2ded5] px-4">
            <Bar w={190} h={6} />
            <span className="ml-auto grid h-7 w-7 place-items-center rounded-full bg-[#1d4ed8]">
              <span className="h-2 w-2 -rotate-45 border-r-2 border-t-2 border-white" />
            </span>
          </div>
        </div>

        {/* RAG flow — a generic retrieval pipeline built from the named tools */}
        <div
          className="absolute inset-0 flex flex-col justify-center px-6 transition-all duration-500"
          style={{
            opacity: view === "pipeline" ? 1 : 0,
            transform: view === "pipeline" ? "none" : "translateY(-10px)",
            pointerEvents: "none",
          }}
        >
          <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#6b6b73]">
            Retrieval-augmented generation
          </p>
          <div className="flex items-stretch justify-between">
            {[
              ["Source", "University website", "#f1eee7", "#141414"],
              ["Embeddings", "Sentence Transformers", "#f1eee7", "#141414"],
              ["Retrieval", "ChromaDB", "#dbe5ff", "#1d4ed8"],
              ["Generation", "Groq API", "#1d4ed8", "#ffffff"],
            ].map(([k, v, bg, fg], i, arr) => (
              <div key={k} className="flex items-center">
                <div
                  className="flex h-[110px] w-[118px] flex-col justify-between rounded-2xl p-3.5"
                  style={{ background: bg, color: fg }}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-70">{k}</span>
                  <span className="font-display text-[14px] font-semibold leading-tight">{v}</span>
                </div>
                {i < arr.length - 1 && (
                  <svg width="24" height="12" viewBox="0 0 24 12" className="mx-0.5 shrink-0" aria-hidden="true">
                    <path d="M0 6h20m0 0-5-5m5 5-5 5" fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 flex items-center gap-3 rounded-full border border-[#e2ded5] px-5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-[#1d4ed8]" />
            <span className="font-display text-[13px] font-medium text-[#141414]">Answers grounded in university information</span>
          </div>
        </div>
      </div>
    </Browser>
  );
}

/* ---------------------------------------------------------- 03 · AURA STORE */
export function AuraMockup() {
  const tints = ["#e8eeff", "#f1eee7", "#dfe7fb", "#ece8df"];
  return (
    <Browser url="aura-store-ecommerce.vercel.app" live>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-[#f0ece3] px-6 py-3.5">
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#141414]">AURA</span>
          <div className="flex items-center gap-5">
            <Bar w={36} h={6} />
            <Bar w={44} h={6} />
            <Bar w={32} h={6} />
            <span className="h-6 w-6 rounded-full bg-[#141414]" />
          </div>
        </div>
        <div className="mx-6 mt-4 flex h-[118px] items-center gap-6 overflow-hidden rounded-2xl bg-[#e8eeff] px-7">
          <div className="flex flex-1 flex-col gap-2.5">
            <Bar w={190} h={13} tone="#141414" />
            <Bar w={140} h={13} tone="#141414" />
            <Bar w={170} h={6} tone="#9fb4ee" />
            <div className="mt-1 h-7 w-24 rounded-full bg-[#1d4ed8]" />
          </div>
          <div className="relative h-[150px] w-[170px] shrink-0 translate-y-5 rounded-[60px_60px_20px_20px] bg-white/70 ring-1 ring-white" />
        </div>
        <div className="grid flex-1 grid-cols-4 gap-4 px-6 pt-4">
          {tints.map((t, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="h-[84px] rounded-xl" style={{ background: t }} />
              <Bar w="70%" h={6} tone="#cfcabf" />
              <Bar w="38%" h={6} tone="#1d4ed8" />
            </div>
          ))}
        </div>
      </div>
    </Browser>
  );
}
