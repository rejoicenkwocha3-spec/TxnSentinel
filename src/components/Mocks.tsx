const Bar = ({ label, v, c }: { label: string; v: number; c: string }) => (
  <div className="flex items-center gap-4 py-3 text-[13px] font-semibold">
    <span className="w-32">{label}</span>
    <div className="h-3 flex-1 rounded-full bg-sage/60"><div className={`h-3 rounded-full ${c}`} style={{ width: `${v}%` }} /></div>
    <span className="w-6 text-right">{v}</span>
  </div>
);
export function MockShell({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-mist p-4 pt-8 shadow-sm md:p-6 md:pt-10">
      <div className="rounded-xl bg-white p-4 text-[12px] shadow-sm"><p className="mb-3 text-sm font-semibold">{title}</p>{children}</div>
    </div>
  );
}
export function MockRiskLogin() {
  return (
    <MockShell title="High Risk Login">
      <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] items-center gap-4">
        <div className="relative mx-auto h-28 w-28">
          <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="#e5e7eb" strokeWidth="4" /><circle cx="18" cy="18" r="15" fill="none" stroke="#c8202f" strokeWidth="4" strokeDasharray="93 100" /></svg>
          <span className="absolute inset-0 grid place-items-center text-2xl font-bold text-[#c8202f]">99</span>
        </div>
        <div className="rounded-lg bg-mist px-3 py-1">
          <Bar label="Copy Paste" v={23} c="bg-lime" /><Bar label="VPN Connection" v={51} c="bg-yellow-300" />
          <Bar label="Unknown Device" v={37} c="bg-lime" /><Bar label="Emulator Device" v={82} c="bg-[#c8202f]" />
        </div>
      </div>
    </MockShell>
  );
}
export function MockMetrics() {
  const h = [30, 62, 40, 28, 22, 18, 14, 12, 10, 8, 6, 5, 5, 4, 3, 3, 2, 2, 2, 8];
  return (
    <MockShell title="Score distribution">
      <div className="mb-3 flex flex-wrap gap-6 text-center">
        {[["Recall", "33.19%"], ["Alert rate", "0.20%"], ["Alerts", "2,085"]].map(([a, b]) => <div key={a}><p className="text-forest-500">{a}</p><p className="font-bold">{b}</p></div>)}
        <span className="ml-auto rounded-full bg-lime px-3 py-1 font-semibold">Threshold ≥ 670</span>
      </div>
      <div className="flex h-36 items-end gap-1">{h.map((x, i) => <div key={i} className={`flex-1 rounded-t ${i > 15 ? "bg-forest/40" : "bg-lime"}`} style={{ height: `${x * 1.6}%` }} />)}</div>
    </MockShell>
  );
}
export function MockConfig() {
  return (
    <MockShell title="Create new configuration">
      <div className="mb-4 flex items-center justify-between">
        {["Configuration name", "Transaction filters", "Watchlist scope", "Matching logic"].map((s, i) => (
          <div key={s} className="flex flex-col items-center gap-1"><span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${i < 3 ? "bg-lime" : "bg-sage"}`}>{i < 3 ? "✓" : 4}</span><span>{s}</span></div>
        ))}
      </div>
      {["Surname abbreviation", "Low-quality nicknames", "Detect title"].map((t, i) => (
        <div key={t} className="flex items-center justify-between border-t border-forest/10 py-2.5"><span>{t}</span><span className={`h-4 w-8 rounded-full ${i === 1 ? "bg-sage" : "bg-forest"}`} /></div>
      ))}
    </MockShell>
  );
}
