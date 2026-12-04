import { Shell } from "@/components/Shell"; import { Hero, CtaBand } from "@/components/PageParts";
export const metadata = { title: "About Us | TxnSentinel" };
const values = [["Explainable by default", "Every score shows the signals behind it. If an analyst cannot explain a decision, it is not a good decision."], ["Humans in control", "AI drafts and suggests. People approve, escalate and close."], ["Privacy and isolation", "Each workspace is isolated with row-level security. Your data is yours."], ["Speed matters", "Money moves in seconds. Controls should too."]];
export default () => <Shell>
  <Hero kicker="About us" title="We exist to keep money moving safely" sub="TxnSentinel gives banks and fintechs a faster way to detect, investigate and stop financial crime." cta={false} />
  <section className="wrap grid gap-12 py-20 lg:grid-cols-2"><h2 className="h-section">Our mission</h2><p className="text-xl leading-relaxed text-forest-500">Financial crime teams are buried in alerts and fragmented tools. We combine deterministic controls, behavioural signals and an AI analyst into a single workspace, so teams spend less time on admin and more time stopping fraud.</p></section>
  <section className="bg-mist py-20"><div className="wrap"><h2 className="h-section">What we believe</h2><div className="mt-10 grid gap-5 md:grid-cols-2">{values.map(([t, d]) => <div key={t} className="rounded-3xl bg-white p-8"><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-3 text-lg text-forest-500">{d}</p></div>)}</div></div></section>
  <CtaBand /></Shell>;
