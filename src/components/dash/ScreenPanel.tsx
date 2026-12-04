"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "./ui";

const blank = { amount: "", currency: "USD", sender: "", beneficiary: "", country: "US", ip_country: "", channel: "transfer", device: "trusted", vpn: false, new_beneficiary: false };
type Res = { id: string; score: number; decision: string; signals: { label: string; points: number }[] };

export function ScreenPanel() {
  const router = useRouter();
  const [f, setF] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Res[] | null>(null);
  const set = (k: string, v: any) => setF((p) => ({ ...p, [k]: v }));

  async function send(payload: unknown) {
    setBusy(true); setErr(""); setRes(null);
    try {
      const r = await fetch("/api/screen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Screening failed");
      setRes(j.results); router.refresh();
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  async function csv(file: File) {
    const lines = (await file.text()).split(/\r?\n/).filter(Boolean);
    const head = lines[0].split(",").map((h) => h.trim());
    const rows = lines.slice(1).map((l) => { const c = l.split(","); const o: any = {}; head.forEach((h, i) => (o[h] = c[i]?.trim())); return o; });
    if (!rows.length) return setErr("CSV has no rows.");
    send(rows);
  }
  return (
    <div className="rounded-2xl bg-white p-6">
      <h2 className="text-lg font-semibold">Screen a transaction</h2>
      <form className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => { e.preventDefault(); send({ ...f, amount: Number(f.amount), ip_country: f.ip_country || null }); }}>
        <input className="field" placeholder="Amount" type="number" step="0.01" min="0.01" required value={f.amount} onChange={(e) => set("amount", e.target.value)} />
        <input className="field" placeholder="Currency (USD)" maxLength={3} required value={f.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} />
        <input className="field" placeholder="Sender" required value={f.sender} onChange={(e) => set("sender", e.target.value)} />
        <input className="field" placeholder="Beneficiary" required value={f.beneficiary} onChange={(e) => set("beneficiary", e.target.value)} />
        <input className="field" placeholder="Beneficiary country (US)" maxLength={2} minLength={2} required value={f.country} onChange={(e) => set("country", e.target.value.toUpperCase())} />
        <input className="field" placeholder="IP country (optional)" maxLength={2} value={f.ip_country} onChange={(e) => set("ip_country", e.target.value.toUpperCase())} />
        <select className="field" value={f.channel} onChange={(e) => set("channel", e.target.value)}>{["transfer", "card", "crypto", "cash", "wallet"].map((x) => <option key={x}>{x}</option>)}</select>
        <select className="field" value={f.device} onChange={(e) => set("device", e.target.value)}>{["trusted", "unknown", "emulator"].map((x) => <option key={x}>{x}</option>)}</select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.vpn} onChange={(e) => set("vpn", e.target.checked)} />VPN / proxy</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.new_beneficiary} onChange={(e) => set("new_beneficiary", e.target.checked)} />New beneficiary</label>
        <button disabled={busy} className="btn-lime justify-center disabled:opacity-60 sm:col-span-2">{busy ? "Screening…" : "Screen transaction"}</button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <label className="btn-line cursor-pointer !px-4 !py-2">Import CSV<input type="file" accept=".csv" className="hidden" onChange={(e) => e.target.files?.[0] && csv(e.target.files[0])} /></label>
        <span className="text-forest-500">Columns: amount,currency,sender,beneficiary,country,ip_country,channel,device,new_beneficiary (max 200 rows)</span>
      </div>
      {err && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {res && (
        <div className="mt-4 space-y-3" role="status">
          {res.map((r) => (
            <div key={r.id} className="rounded-xl bg-mist p-4">
              <div className="flex items-center gap-3"><span className="text-2xl font-semibold">{r.score}</span><Badge v={r.decision} /></div>
              <ul className="mt-2 list-disc pl-5 text-sm">{r.signals.length ? r.signals.map((s) => <li key={s.label}>{s.label} (+{s.points})</li>) : <li>No risk signals triggered.</li>}</ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
