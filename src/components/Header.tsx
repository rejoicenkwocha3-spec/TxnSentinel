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
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label="TxnSentinel home"><Logo /></Link>
        <nav className="hidden rounded-xl bg-mist px-2 py-2 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <div key={n.label} className="relative" onMouseEnter={() => setDd(n.items.length ? n.label : null)}>
              <Link href={n.href} className="block rounded-lg px-3 py-2 text-[15px] font-semibold text-forest-500 transition hover:text-forest">{n.label}</Link>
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
        <div className="hidden items-center gap-5 lg:flex">
          <span className="font-semibold">EN</span>
          <Link href="/pricing" className="font-semibold">Pricing</Link>
          <Link href="/login" className="font-semibold">Sign in</Link>
          <Link href="/signup" className="btn-lime">Get started</Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-forest" /><span className="mt-1.5 block h-0.5 w-6 bg-forest" /><span className="mt-1.5 block h-0.5 w-6 bg-forest" />
        </button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-auto border-t border-forest/10 bg-white px-5 pb-6 lg:hidden">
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
