"use client";
import { useState } from "react";
export function Accordion({ items }: { items: { t: string; d: string }[] }) {
  const [o, setO] = useState(0);
  return (
    <div>
      {items.map((it, i) => (
        <div key={it.t} className="border-t border-forest/15 py-6">
          <button className="flex w-full items-center justify-between text-left text-xl font-semibold" onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i}>
            {it.t}<span className="text-2xl">{o === i ? "−" : "+"}</span>
          </button>
          {o === i && <p className="mt-4 pr-8 text-lg leading-relaxed text-forest-500">{it.d}</p>}
        </div>
      ))}
    </div>
  );
}
