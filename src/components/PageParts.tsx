import Link from "next/link";
import type { Page } from "@/lib/site";
export function Hero({ kicker, title, sub, cta = true }: { kicker?: string; title: string; sub: string; cta?: boolean }) {
  return (
    <section className="bleed pb-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-20 text-white md:px-[9%] md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,#7d8f62_0,transparent_55%)] opacity-80" />
        <div className="relative max-w-3xl">
          {kicker && <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-lime">{kicker}</p>}
          <h1 className="h-display">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">{sub}</p>
          {cta && <div className="mt-8 flex gap-4"><Link href="/signup" className="btn-lime">Get started ›</Link><Link href="/pricing" className="inline-flex items-center rounded-lg border border-white/50 px-5 py-3 font-semibold hover:bg-white/10">See pricing</Link></div>}
        </div>
      </div>
    </section>
  );
}
export function CtaBand() {
  return (
    <section className="wrap py-20">
      <div className="rounded-[2rem] bg-lime-200 p-10 text-center md:p-16">
        <h2 className="h-section">Ready to see TxnSentinel in action?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-forest-500">Create a workspace and screen your first transaction in minutes.</p>
        <Link href="/signup" className="btn-dark mt-8">Get started ›</Link>
      </div>
    </section>
  );
}
export function Detail({ p, section, all }: { p: Page; section: string; all: Page[] }) {
  return (
    <>
      <Hero kicker={section} title={p.title} sub={p.blurb} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-2">
        <div><h2 className="h-section">What it does</h2><p className="mt-6 text-xl leading-relaxed text-forest-500">{p.body}</p></div>
        <ul className="grid gap-4">{p.points.map((x) => <li key={x} className="card flex items-center gap-4 text-lg font-semibold"><span className="grid h-8 w-8 place-items-center rounded-full bg-lime">✓</span>{x}</li>)}</ul>
      </section>
      <section className="bg-mist py-16"><div className="wrap">
        <h3 className="text-2xl font-semibold">Explore more</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {all.filter((a) => a.slug !== p.slug).slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/${section.toLowerCase()}/${a.slug}`} className="rounded-3xl bg-white p-6 transition hover:shadow-lg"><p className="text-xl font-semibold">{a.title}</p><p className="mt-2 text-forest-500">{a.blurb}</p></Link>
          ))}
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
export function Index({ section, title, sub, pages }: { section: string; title: string; sub: string; pages: Page[] }) {
  return (
    <>
      <Hero kicker={section} title={title} sub={sub} />
      <section className="wrap grid gap-5 py-20 md:grid-cols-2 lg:grid-cols-3">
        {pages.map((p) => (
          <Link key={p.slug} href={`/${section.toLowerCase()}/${p.slug}`} className="group rounded-3xl bg-mist p-8 transition hover:bg-lime-200">
            <h3 className="text-2xl font-semibold">{p.title}</h3><p className="mt-3 text-forest-500">{p.blurb}</p>
            <span className="mt-6 inline-block font-semibold underline underline-offset-4">Learn more ›</span>
          </Link>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
