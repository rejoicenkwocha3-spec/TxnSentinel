import Link from "next/link";
import { Shell } from "@/components/Shell"; import { Hero, CtaBand } from "@/components/PageParts"; import { plans, freeLimit } from "@/lib/site";
export const metadata = { title: "Pricing | TxnSentinel" };
const faq = [["How does billing work?", "Choose a plan and complete checkout. Your plan is activated on your account once the payment is verified."], ["What happens at my limit?", "Screening pauses until your monthly allowance resets or you upgrade."], ["Can I try before paying?", `Yes. Every new workspace includes ${freeLimit} free screenings.`]];
export default () => <Shell><Hero kicker="Pricing" title="Simple plans that scale with your volume" sub={`Start free with ${freeLimit} screenings, then pick the plan that fits.`} cta={false} />
  <section className="wrap grid gap-5 py-20 lg:grid-cols-3">{plans.map((p) => (
    <div key={p.id} className={`flex flex-col rounded-[2rem] p-8 ${"popular" in p && p.popular ? "bg-forest text-white" : "bg-mist"}`}>
      {"popular" in p && p.popular && <span className="mb-4 w-fit rounded-full bg-lime px-3 py-1 text-sm font-semibold text-forest">Most popular</span>}
      <h3 className="text-2xl font-semibold">{p.name}</h3><p className="mt-1 opacity-70">{p.blurb}</p>
      <p className="mt-6 text-5xl font-semibold">${p.price}<span className="text-lg font-normal opacity-70"> /month</span></p>
      <ul className="mt-8 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3"><span>✓</span>{f}</li>)}</ul>
      <Link href={`/signup`} className={`mt-8 justify-center ${"popular" in p && p.popular ? "btn-lime" : "btn-dark"}`}>Get started</Link>
      <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 text-center text-sm underline">Pay for {p.name} directly</a>
    </div>))}</section>
  <section className="wrap max-w-3xl pb-20"><h2 className="h-section mb-8">Questions</h2>{faq.map(([q, a]) => <div key={q} className="border-t border-forest/15 py-6"><h3 className="text-xl font-semibold">{q}</h3><p className="mt-2 text-forest-500">{a}</p></div>)}</section><CtaBand /></Shell>;
