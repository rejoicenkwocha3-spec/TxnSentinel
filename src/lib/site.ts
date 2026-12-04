export type Page = { slug: string; title: string; blurb: string; points: string[]; body: string };
export const platformPages: Page[] = [
  { slug: "fraud-prevention", title: "Fraud Prevention", blurb: "Score every payment in milliseconds.", body: "Combine behavioural signals, device intelligence and your own rules to decide approve, review or block before money moves.", points: ["Real-time risk scoring (0–1000)", "Velocity, amount, geography and channel checks", "Rule builder with instant backtesting", "Explainable decisions on every transaction"] },
  { slug: "aml-compliance", title: "Anti-Money Laundering", blurb: "Monitoring that scales with regulation.", body: "Detect structuring, rapid movement of funds and high-risk corridors, then route alerts into audit-ready cases.", points: ["Transaction monitoring scenarios", "Watchlist and high-risk country screening", "Structuring and smurfing detection", "SAR-ready case files"] },
  { slug: "identity-protection", title: "Identity Protection", blurb: "Protect identities beyond data.", body: "Unite behavioural and device intelligence to spot account takeover, mule accounts and manipulation early.", points: ["Device and emulator signals", "Behavioural biometrics inputs", "Account takeover indicators", "Low-friction step-up decisions"] },
  { slug: "case-management", title: "Case Management", blurb: "From alert to resolution in one place.", body: "Triage alerts, assign investigators, add notes and close cases with a complete audit trail.", points: ["Alert queues and priorities", "Investigator assignment and notes", "Evidence timeline", "Exportable case reports"] },
  { slug: "data-orchestration", title: "Data Orchestration", blurb: "Bring your signals together.", body: "Ingest transactions through the API or CSV and enrich them with the context your analysts need.", points: ["REST API and CSV import", "Field mapping and validation", "Customer and merchant profiles", "Secure storage with row-level isolation"] },
  { slug: "sentinel-agent", title: "Warden AI Agent", blurb: "An AI analyst for fraud teams.", body: "Warden drafts case narratives, explains scores and suggests next steps so analysts spend time on judgement.", points: ["Plain-language score explanations", "Case summary drafting", "Suggested rule improvements", "Human stays in control"] },
];
export const solutionPages: Page[] = [
  { slug: "banks", title: "Banks", blurb: "Enterprise-grade defence for retail and commercial banking.", body: "Protect cards, transfers and onboarding while keeping false positives low.", points: ["Card and account fraud", "Authorised push payment scams", "AML transaction monitoring", "Regulatory reporting support"] },
  { slug: "fintechs", title: "Fintechs", blurb: "Ship fast without shipping risk.", body: "Launch with production-ready controls and grow into advanced scenarios.", points: ["API-first integration", "Flexible rules", "Usage-based limits", "Rapid onboarding"] },
  { slug: "payment-processors", title: "Payment Processors", blurb: "Screen volume at the speed of payments.", body: "Per-merchant risk, chargeback prevention and consistent decisions at scale.", points: ["Merchant risk profiles", "Chargeback signals", "Velocity controls", "Batch screening"] },
  { slug: "marketplaces", title: "Marketplaces", blurb: "Trust between buyers and sellers.", body: "Detect seller fraud, mule payouts and promo abuse.", points: ["Payout monitoring", "Seller onboarding checks", "Promo abuse patterns", "Dispute evidence"] },
  { slug: "crypto-exchanges", title: "Crypto & Digital Assets", blurb: "Risk controls for digital value.", body: "Screen deposits and withdrawals against high-risk patterns and corridors.", points: ["Deposit/withdrawal screening", "Rapid in-out flows", "Structuring detection", "Travel-rule data fields"] },
  { slug: "insurers", title: "Insurers", blurb: "Stop claims and premium fraud.", body: "Flag unusual payout patterns and repeated claimants for review.", points: ["Claim payout screening", "Repeat-claimant signals", "Case workflows", "Audit trail"] },
];
export const resourcePages: Page[] = [
  { slug: "guides", title: "Guides & Playbooks", blurb: "Practical guides for fraud and AML teams.", body: "Step-by-step playbooks for tuning rules, reducing false positives and building a case-handling process.", points: ["Rule tuning playbook", "Alert triage checklist", "Onboarding risk guide", "SAR narrative template"] },
  { slug: "documentation", title: "Documentation", blurb: "Everything you need to integrate.", body: "Screen a transaction with one request. See the Screening API and CSV import format.", points: ["POST /api/screen", "CSV columns", "Risk bands", "Rule reference"] },
  { slug: "blog", title: "Insights", blurb: "Perspectives on financial crime.", body: "Analysis of emerging fraud typologies and how to respond.", points: ["Scam typologies", "Mule account trends", "Model governance", "Regulatory updates"] },
];
export const nav = [
  { label: "Platform", href: "/platform", items: platformPages.map((p) => ({ label: p.title, href: `/platform/${p.slug}`, sub: p.blurb })) },
  { label: "Solutions", href: "/solutions", items: solutionPages.map((p) => ({ label: p.title, href: `/solutions/${p.slug}`, sub: p.blurb })) },
  { label: "Resources", href: "/resources", items: resourcePages.map((p) => ({ label: p.title, href: `/resources/${p.slug}`, sub: p.blurb })) },
  { label: "About Us", href: "/about", items: [] },
  { label: "Partners", href: "/partners", items: [] },
  { label: "Research", href: "/research", items: [] },
];
export const plans = [
  { id: "starter", name: "Starter", price: 47, link: process.env.NEXT_PUBLIC_PAY_STARTER ?? "https://selar.com/47plan?currency=USD", limit: 500, rules: 5, blurb: "For teams validating their first controls.", features: ["500 screenings / month", "5 custom rules", "Alerts & cases", "CSV import", "Email support"] },
  { id: "growth", name: "Growth", price: 57, link: process.env.NEXT_PUBLIC_PAY_GROWTH ?? "https://selar.com/57plan?currency=USD", limit: 2500, rules: 20, blurb: "For growing fintechs with real volume.", features: ["2,500 screenings / month", "20 custom rules", "Warden AI summaries", "Case notes & assignment", "Priority support"], popular: true },
  { id: "scale", name: "Scale", price: 97, link: process.env.NEXT_PUBLIC_PAY_SCALE ?? "https://selar.com/97plan?currency=USD", limit: 10000, rules: 100, blurb: "For high-volume risk operations.", features: ["10,000 screenings / month", "100 custom rules", "Warden AI summaries", "Full audit exports", "Dedicated onboarding"] },
] as const;
export const freeLimit = 50;
