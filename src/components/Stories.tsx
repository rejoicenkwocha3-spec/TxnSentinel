"use client";
import Link from "next/link";
import { useRef } from "react";
const stories = [
  { tag: "Scenario · Retail bank", q: "“Catch complex fraud scenarios before funds leave”", pts: ["Velocity and amount rules", "Explainable scores", "Fewer manual reviews"], g: "from-[#5a45d6] to-[#1d1d5e]" },
  { tag: "Scenario · Fintech", q: "“Stand up production controls in a day”", pts: ["API-first screening", "CSV backfill", "Rules without code"], g: "from-[#0e0e2b] to-[#2d2a8a]" },
  { tag: "Scenario · Payment processor", q: "“Spot mule accounts moving money fast”", pts: ["Rapid in–out detection", "Structuring alerts", "Case-ready evidence"], g: "from-[#2a2a6b] to-[#8a78ee]" },
];
export function Stories() {
  const r = useRef<HTMLDivElement>(null);
  const go = (d: number) => r.current?.scrollBy({ left: d * (r.current?.clientWidth ?? 700) * 0.95, behavior: "smooth" });
  return (
    <>
      <div ref={r} className="mx-auto flex w-full snap-x gap-5 overflow-x-auto pb-4 pl-5 md:w-[min(1440px,82%)] md:pl-0 [scrollbar-width:none]">
        {stories.map((s) => (
          <div key={s.tag} className={`relative flex min-h-[420px] w-[92%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br ${s.g} p-8 text-white md:min-h-[520px] md:w-[96%] md:flex-row md:p-12`}>
            <div className="max-w-sm">
              <span className="rounded-full border border-white/50 px-3 py-1 text-sm">{s.tag}</span>
              <p className="mt-6 text-3xl font-semibold leading-tight md:text-4xl">{s.q}</p>
              <Link href="/resources/guides" className="btn-lime mt-8">View playbook ›</Link>
            </div>
            <ul className="mt-8 w-full self-end rounded-3xl bg-white/15 p-6 text-xl font-semibold backdrop-blur md:mt-0 md:w-80">
              {s.pts.map((p) => <li key={p} className="border-b border-white/20 py-4 last:border-0">{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap mt-4 flex gap-3">
        <button aria-label="Previous" onClick={() => go(-1)} className="h-12 w-12 rounded-full bg-sage text-xl">‹</button>
        <button aria-label="Next" onClick={() => go(1)} className="h-12 w-12 rounded-full bg-forest text-xl text-lime">›</button>
      </div>
    </>
  );
}
