import { Shell } from "@/components/Shell"; import { Hero } from "@/components/PageParts"; import Link from "next/link";
export const metadata = { title: "Partners | TxnSentinel" };
const t = [["Technology partners", "Integrate TxnSentinel screening into core banking, payment gateways and KYC platforms."], ["Consulting partners", "Help financial institutions design risk operations and tune rules on TxnSentinel."], ["Referral partners", "Introduce banks and fintechs to TxnSentinel and share in the value you create."]];
export default () => <Shell><Hero kicker="Partners" title="Grow with the TxnSentinel ecosystem" sub="Work with us to bring real-time financial crime prevention to more institutions." cta={false} />
  <section className="wrap grid gap-5 py-20 md:grid-cols-3">{t.map(([a, b]) => <div key={a} className="card"><h3 className="text-2xl font-semibold">{a}</h3><p className="mt-3 text-forest-500">{b}</p></div>)}</section>
  <section className="wrap pb-20 text-center"><Link href="/contact" className="btn-dark">Become a partner ›</Link></section></Shell>;
