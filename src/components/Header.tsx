"use client";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur" onMouseLeave={() => setDd(null)}>
      <div className="mx-auto flex h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-5 xl:px-10">
        <Link href="/" aria-label="TxnSentinel home"><Logo size={30} /></Link>
        <nav className="hidden rounded-xl bg-mist px-2 py-2 min-[900px]:flex" aria-label="Main">
          {nav.map((n) => (
            <div key={n.label} className="relative" onMouseEnter={() => setDd(n.items.length ? n.label : null)}>
              <Link href={n.href} className="block whitespace-nowrap rounded-lg px-2 py-2 text-[14px] font-semibold xl:px-3 xl:text-[15px] text-forest-500 transition hover:text-forest">{n.label}</Link>
              {dd === n.label && (
                <div className="absolute left-0 top-full w-[420px] pt-3">
                  <div className="rounded-2xl border border-forest/10 bg-white p-3 shadow-xl">
                    {n.items.map((i) => (
                      <Link key={i.href} href={i.href} className="block rounded-xl px-4 py-3 hover:bg-mist">
                        <span className="block font-semibold">{i.label}</span>
                        <span className="text-sm text-forest-500">{i.sub}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-3 whitespace-nowrap min-[900px]:flex xl:gap-5">
          <span className="flex items-center gap-4 font-semibold"><span className="hidden items-center gap-4 xl:flex">EN <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 1l5 5 5-5"/></svg></span><svg aria-label="Search" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span>
          <Link href="/pricing" className="hidden font-semibold xl:block">Pricing</Link>
          <Link href="/login" className="font-semibold">Sign in</Link>
          <Link href="/signup" className="btn-lime !px-4 xl:!px-5">Get started</Link>
        </div>
        <button className="min-[900px]:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-forest" /><span className="mt-1.5 block h-0.5 w-6 bg-forest" /><span className="mt-1.5 block h-0.5 w-6 bg-forest" />
        </button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-forest/10 bg-white px-5 pb-6 min-[900px]:hidden">
          {nav.map((n) => (
            <div key={n.label} className="border-b border-forest/10 py-3">
              <Link href={n.href} onClick={() => setOpen(false)} className="text-lg font-semibold">{n.label}</Link>
              <div className="mt-2 grid gap-1 pl-3">
                {n.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="py-1 text-forest-500">{i.label}</Link>)}
              </div>
            </div>
          ))}
          <div className="mt-5 grid gap-3">
            <Link href="/pricing" className="btn-line" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="/login" className="btn-line" onClick={() => setOpen(false)}>Sign in</Link>
            <Link href="/signup" className="btn-lime justify-center" onClick={() => setOpen(false)}>Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
