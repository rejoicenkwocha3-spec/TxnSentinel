"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
type R = { id: string; name: string; field: string; operator: string; value: string; score: number; enabled: boolean };
export function RulesManager({ rules, max }: { rules: R[]; max: number }) {
  const router = useRouter(); const sb = supabaseBrowser();
  const [f, setF] = useState({ name: "", field: "amount", operator: "gt", value: "", score: "200" }); const [err, setErr] = useState("");
  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (rules.length >= max) return setErr(`Your plan allows ${max} rules. Upgrade in Billing for more.`);
    const { error } = await sb.from("ts_rules").insert({ ...f, score: Number(f.score) });
    if (error) setErr(error.message); else { setF({ ...f, name: "", value: "" }); router.refresh(); }
  }
  const toggle = async (r: R) => { await sb.from("ts_rules").update({ enabled: !r.enabled }).eq("id", r.id); router.refresh(); };
  const del = async (r: R) => { await sb.from("ts_rules").delete().eq("id", r.id); router.refresh(); };
  return (
    <>
      <form onSubmit={add} className="grid gap-3 rounded-2xl bg-white p-6 md:grid-cols-6">
        <input className="field md:col-span-2" placeholder="Rule name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <select className="field" value={f.field} onChange={(e) => setF({ ...f, field: e.target.value })}>{["amount", "country", "channel", "sender", "beneficiary"].map((x) => <option key={x}>{x}</option>)}</select>
        <select className="field" value={f.operator} onChange={(e) => setF({ ...f, operator: e.target.value })}><option value="gt">greater than</option><option value="lt">less than</option><option value="eq">equals</option><option value="in">in list (a,b,c)</option></select>
        <input className="field" placeholder="Value" required value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} />
        <input className="field" type="number" min={1} max={1000} title="Points added to score" required value={f.score} onChange={(e) => setF({ ...f, score: e.target.value })} />
        <button className="btn-lime justify-center md:col-span-6">Add rule ({rules.length}/{max})</button>
        {err && <p role="alert" className="text-sm text-red-700 md:col-span-6">{err}</p>}
      </form>
      <div className="mt-4 space-y-2">{rules.map((r) => (
        <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4"><div><p className="font-semibold">{r.name}</p><p className="text-sm text-forest-500">If {r.field} {r.operator} “{r.value}” → +{r.score} points</p></div>
          <div className="flex gap-2"><button onClick={() => toggle(r)} className="btn-line !px-4 !py-2 text-sm">{r.enabled ? "Disable" : "Enable"}</button><button onClick={() => del(r)} className="btn-line !px-4 !py-2 text-sm">Delete</button></div></div>))}
        {!rules.length && <p className="rounded-2xl bg-white p-10 text-center text-forest-500">No custom rules. Built-in signals always apply.</p>}</div>
    </>
  );
}
