"use client";
import { useEffect, useState } from "react";
export function Cookie() {
  const [open, setOpen] = useState(false); const [done, setDone] = useState(false);
  useEffect(() => { setDone(localStorage.getItem("ts_cookie") === "1"); }, []);
  const set = (v: string) => { localStorage.setItem("ts_cookie", "1"); localStorage.setItem("ts_cookie_choice", v); setDone(true); setOpen(false); };
  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-forest/15 bg-white p-4 text-sm shadow-xl">
          <p>We use essential cookies to keep you signed in, and optional ones to improve the site.</p>
          <div className="mt-3 flex gap-2"><button className="btn-dark !px-3 !py-2" onClick={() => set("all")}>Accept all</button><button className="btn-line !px-3 !py-2" onClick={() => set("essential")}>Essential only</button></div>
        </div>)}
      <button aria-label="Cookie settings" onClick={() => setOpen(!open)} className={`grid h-12 w-12 place-items-center rounded-full border-2 border-forest bg-lime-200 text-xl shadow-md ${done ? "opacity-70" : ""}`}>🍪</button>
    </div>
  );
}
