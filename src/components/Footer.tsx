import Link from "next/link";
import { platformPages, solutionPages } from "@/lib/site";
import { Logo } from "./Logo";
const col = (title: string, links: [string, string][]) => (
  <div>
    <h4 className="mb-4 font-semibold text-lime">{title}</h4>
    <ul className="space-y-2.5 text-white/75">{links.map(([l, h]) => <li key={l}><Link className="hover:text-white" href={h}>{l}</Link></li>)}</ul>
  </div>
);
export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-white/70">Real-time fraud and AML screening, built to keep money moving safely.</p>
          <Link href="/signup" className="btn-lime mt-6">Get started</Link>
        </div>
        {col("Platform", platformPages.map((p) => [p.title, `/platform/${p.slug}`]))}
        {col("Solutions", solutionPages.map((p) => [p.title, `/solutions/${p.slug}`]))}
        {col("Resources", [["Guides", "/resources/guides"], ["Documentation", "/resources/documentation"], ["Insights", "/resources/blog"], ["Research", "/research"], ["Pricing", "/pricing"]])}
        {col("Company", [["About Us", "/about"], ["Partners", "/partners"], ["Contact", "/contact"], ["Sign in", "/login"], ["Get started", "/signup"], ["Privacy", "/privacy"], ["Terms", "/terms"]])}
      </div>
      <div className="wrap border-t border-white/10 py-6 text-sm text-white/55">© {new Date().getFullYear()} TxnSentinel. All rights reserved.</div>
    </footer>
  );
}
