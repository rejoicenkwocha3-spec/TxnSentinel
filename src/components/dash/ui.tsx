export const Stat = ({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) => (
  <div className="rounded-2xl bg-white p-5"><p className="text-sm text-forest-500">{label}</p><p className="mt-1 text-3xl font-semibold">{value}</p>{sub && <p className="mt-1 text-xs text-forest-500">{sub}</p>}</div>
);
export const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div className="mb-6"><h1 className="text-3xl font-semibold tracking-tight">{children}</h1>{sub && <p className="mt-1 text-forest-500">{sub}</p>}</div>
);
const c: Record<string, string> = { approve: "bg-lime", review: "bg-yellow-300", block: "bg-[#c8202f] text-white", high: "bg-[#c8202f] text-white", medium: "bg-yellow-300", low: "bg-lime", open: "bg-yellow-300", dismissed: "bg-sage", escalated: "bg-[#c8202f] text-white", investigating: "bg-yellow-300", closed: "bg-sage" };
export const Badge = ({ v }: { v: string }) => <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${c[v] ?? "bg-sage"}`}>{v}</span>;
