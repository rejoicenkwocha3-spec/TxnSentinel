import Link from "next/link";
import { Shell } from "@/components/Shell";
import { Accordion } from "@/components/Accordion";
import { Stories } from "@/components/Stories";
import { MockConfig, MockMetrics, MockRiskLogin } from "@/components/Mocks";

const resources = [
  { t: "Fraud Prevention", d: "A practical playbook for real-time scoring, thresholds and review queues.", b: "Download", bg: "bg-lime-200", g: "FP" },
  { t: "Anti-Money Laundering", d: "How to design transaction-monitoring scenarios that analysts can act on.", b: "Download", bg: "bg-lime-200", g: "AML" },
  { t: "Rule Tuning Guide", d: "Cut false positives with backtesting, segmentation and clean feedback loops.", b: "Download", bg: "bg-lime-200", g: "TUNE" },
  { t: "Meet Warden, our AI analyst", d: "How Warden explains scores and drafts case narratives for your team.", b: "Read more", bg: "bg-sage", g: "AI" },
];
const stats = [
  ["12", "built-in risk signals scored on every transaction"],
  ["0–1000", "explainable risk score with approve, review or block decisions"],
  ["1 request", "to screen a payment through the API or a CSV upload"],
];
const proven = [
  { t: "Purpose-built AI. Proven approach.", d: "Every decision is a transparent blend of deterministic rules and risk signals. Warden, our AI analyst, works alongside your team on the grunt work so people can focus on the calls only they can make." },
  { t: "Built for banks and fintechs.", d: "From a first rule to a full risk operation: screening, alerts, cases and audit trail share one data model and one workspace." },
  { t: "Global intelligence. Collective power.", d: "Built-in high-risk corridor and structuring checks give you a strong starting point, then your own rules tailor it to your portfolio." },
  { t: "Always adapting. Always ahead.", d: "Change a threshold, backtest it against history and ship it the same day. No release cycle required." },
];

export default function Home() {
  return (
    <Shell>
      {/* Hero */}
      <section className="bleed pb-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,#7d8f62_0,transparent_55%),radial-gradient(ellipse_at_10%_90%,#0e1405_0,transparent_60%)] opacity-90" />
          <div className="absolute right-[8%] top-10 hidden h-64 w-64 rounded-full bg-lime/20 blur-3xl md:block" />
          <div className="relative grid min-h-[620px] gap-10 p-8 md:px-[9%] md:py-14 min-[900px]:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-end pb-4">
              <h1 className="h-display md:!text-[clamp(2.6rem,5.3vw,5rem)]">Agentic AI built to keep the world&apos;s money moving safely</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">From global banks to emerging fintechs, stop fraud and financial crime in real time, with scoring that catches risk and an AI agent that helps your teams act and respond faster.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/signup" className="btn-lime">Get started <span>›</span></Link>
                <Link href="/login" className="inline-flex items-center rounded-lg border border-white/50 px-5 py-3 font-semibold hover:bg-white/10">Sign in</Link>
              </div>
            </div>
            <div className="flex items-end min-[900px]:justify-end">
              <div className="w-full max-w-[430px] rounded-3xl bg-white p-2 text-forest shadow-2xl">
                <div className="relative grid h-52 place-items-center rounded-2xl bg-[#1d2a07]">
                  <div className="absolute inset-y-4 left-1/2 w-28 -translate-x-1/2 rounded-lg bg-white/90 p-2 text-[7px] leading-tight text-forest-500">Warden<br />You can review case data for your audit…<br />1. Filter alerts<br />2. Export results</div>
                  <Link href="/platform/sentinel-agent" aria-label="Meet Warden" className="relative grid h-16 w-16 place-items-center rounded-full bg-black/60 text-3xl text-white">▶</Link>
                </div>
                <div className="p-4">
                  <span className="rounded-full bg-lime px-3 py-1 text-sm font-semibold">New</span>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug">Meet Warden, the AI agent for fraud teams</h3>
                  <p className="mt-2 text-forest-500">Take control of rules, alerts and SAR narratives. Less time on admin, more time stopping fraud.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="mt-14 bg-forest py-20 text-white">
        <div className="wrap">
          <h2 className="h-section text-center">Industry-leading risk management</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {resources.map((r) => (
              <div key={r.t} className="flex flex-col rounded-3xl bg-mist p-2.5 text-forest">
                <div className={`grid h-48 place-items-center rounded-2xl ${r.bg} text-5xl font-bold tracking-tight text-forest/70`}>{r.g}</div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl font-semibold leading-tight">{r.t}</h3>
                  <p className="mt-4 flex-1 text-lg leading-snug">{r.d}</p>
                  <Link href="/resources/guides" className="btn-line mt-8 !bg-transparent hover:!bg-forest">{r.b} ›</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="bg-lime-200 py-20">
        <div className="wrap text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-forest-500">Use cases</p>
          <h2 className="h-section mt-3">Real scenarios, real impact.</h2>
          <Link href="/solutions" className="btn-dark mt-10">View all solutions ›</Link>
        </div>
        <div className="mt-14"><Stories /></div>
        <p className="wrap mt-6 text-sm text-forest-500">Scenarios are illustrative examples of how teams use TxnSentinel, not customer testimonials.</p>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="wrap">
          <h2 className="h-section text-center">We deliver measurable protection.</h2>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {stats.map(([a, b]) => (
              <div key={a} className="relative min-h-[300px] overflow-hidden rounded-3xl bg-sage/60 p-8">
                <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(circle_at_30%_0,#ffb3e6_0,transparent_50%),radial-gradient(circle_at_80%_20%,#b8fc80_0,transparent_45%),radial-gradient(circle_at_60%_60%,#b9c6ff_0,transparent_45%)] opacity-90" />
                <p className="relative text-5xl font-semibold leading-tight">{a}</p>
                <p className="relative mt-3 text-3xl font-semibold leading-tight">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RiskOps */}
      <section className="pb-10">
        <div className="wrap text-center">
          <h2 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">TxnSentinel unifies defence across the entire financial crime lifecycle, securing your business and the world&apos;s money with one proven approach.</h2>
          <Link href="/platform" className="btn-dark mt-10">Learn more ›</Link>
        </div>
        <div className="wrap mt-24 space-y-28">
          <Feature title="Outsmart sophisticated scams and fraud" text="Turn fragmented signals into smart, AI-first real-time decisions, helping banks stop fraud and scams at scale with fewer false positives." href="/platform/fraud-prevention"><MockMetrics /></Feature>
          <Feature flip title="Protecting identities beyond data" text="By uniting real-time behavioural and device intelligence, identify abnormal behaviour and signs of manipulation early, so you can intervene before harm is done without adding unnecessary friction." href="/platform/identity-protection"><MockRiskLogin /></Feature>
          <Feature title="Maximise your AML efficiency" text="AI-powered AML that scales with regulatory change and product expansion, enabling accurate, explainable monitoring and faster investigations." href="/platform/aml-compliance"><MockConfig /></Feature>
          <Feature flip title="Investigate faster with unified cases" text="Every alert, note and decision lives in one case file. Assign work, add evidence and close with a complete audit trail." href="/platform/case-management"><MockCases /></Feature>
        </div>
      </section>

      {/* Proven AI */}
      <section className="bg-mist py-24">
        <div className="wrap">
          <svg className="mx-auto mb-10 h-12 w-14 text-forest" viewBox="0 0 56 48" fill="currentColor" aria-hidden><path d="M2 40c14-2 26-10 34-24l-9 1 12-14 11 16-9-1C32 36 18 44 2 40z"/></svg>
          <h2 className="mx-auto max-w-4xl text-center text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Proven risk controls, now backed by an AI agent that keeps you focused on what really matters.</h2>
          <div className="mt-16 grid items-start gap-10 lg:grid-cols-2">
            <Accordion items={proven} />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#d7e3c4] via-[#9fb57a] to-[#3a4620]">
              <div className="absolute inset-x-8 bottom-8 rounded-2xl bg-white/90 p-5 shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-wide text-forest-500">Warden · case summary</p>
                <p className="mt-2 text-sm leading-relaxed">Three transfers of 9,400 USD within 40 minutes to a new beneficiary in a high-risk corridor. Pattern is consistent with structuring. Recommend: escalate to AML review.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wrap py-20">
        <div className="grid overflow-hidden rounded-[2rem] bg-forest text-white md:grid-cols-2">
          <div className="p-10 md:p-14">
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">We don&apos;t just defend, we dominate the threat landscape.</h2>
            <Link href="/signup" className="btn-lime mt-10">Get started ›</Link>
          </div>
          <div className="min-h-[260px] bg-[radial-gradient(circle_at_60%_40%,#b8fc80_0,#6b7a52_35%,#1c230b_75%)]" />
        </div>
      </section>
    </Shell>
  );
}

function Feature({ title, text, href, flip, children }: { title: string; text: string; href: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <h3 className="break-words text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-[3.4rem]">{title}</h3>
        <p className="mt-6 text-xl leading-snug">{text}</p>
        <Link href={href} className="mt-8 inline-flex items-center gap-3 font-semibold underline decoration-2 underline-offset-4"><span>›</span>Learn more</Link>
      </div>
      <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{children}</div>
    </div>
  );
}

function MockCases() {
  const rows = [["CASE-1042", "Structuring", "High", "bg-[#c8202f] text-white"], ["CASE-1041", "Account takeover", "Medium", "bg-yellow-300"], ["CASE-1039", "Mule account", "Low", "bg-lime"]];
  return (
    <div className="overflow-hidden rounded-[2rem] bg-mist p-4 pt-8 md:p-6 md:pt-10">
      <div className="rounded-xl bg-white p-4 text-[12px]">
        <p className="mb-3 text-sm font-semibold">Open cases</p>
        {rows.map((r) => (
          <div key={r[0]} className="flex items-center justify-between border-t border-forest/10 py-3"><span className="font-semibold">{r[0]}</span><span>{r[1]}</span><span className={`rounded-full px-3 py-1 font-semibold ${r[3]}`}>{r[2]}</span></div>
        ))}
      </div>
    </div>
  );
}
