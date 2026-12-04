"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Badge } from "./ui";
type C = { id: string; title: string; status: string; priority: string; assignee: string | null; summary: string | null; transaction_id: string | null; ts_case_notes: { id: string; body: string; created_at: string }[] };
export function CaseCard({ c }: { c: C }) {
  const router = useRouter(); const sb = supabaseBrowser();
  const [note, setNote] = useState(""); const [err, setErr] = useState(""); const [ai, setAi] = useState(""); const [busy, setBusy] = useState(false);
  const upd = async (patch: object) => { const { error } = await sb.from("ts_cases").update(patch).eq("id", c.id); if (error) setErr(error.message); router.refresh(); };
  async function addNote(e: React.FormEvent) { e.preventDefault(); if (!note.trim()) return; const { error } = await sb.from("ts_case_notes").insert({ case_id: c.id, body: note.trim() }); if (error) setErr(error.message); else setNote(""); router.refresh(); }
  async function explain() {
    if (!c.transaction_id) return; setBusy(true); setErr("");
    const r = await fetch("/api/ai/explain", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ transactionId: c.transaction_id }) });
    const j = await r.json(); setBusy(false);
    if (!r.ok) return setErr(j.error);
    const text = `${j.summary}\nRecommendation: ${j.recommendation}.\nNext steps: ${j.next_steps.join("; ")}.${j.source === "template" ? "" : ""}`;
    setAi(`[${j.source === "gemini" ? "Warden AI" : "Template summary"}] ${text}`);
    await upd({ summary: text });
  }
  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><div className="flex gap-2"><Badge v={c.priority} /><Badge v={c.status} /></div><h3 className="mt-2 text-lg font-semibold">{c.title}</h3></div>
        <div className="flex gap-2">
          <select aria-label="Status" className="field !w-auto !py-2" value={c.status} onChange={(e) => upd({ status: e.target.value })}>{["open", "investigating", "closed"].map((s) => <option key={s}>{s}</option>)}</select>
          <button onClick={explain} disabled={busy || !c.transaction_id} className="btn-lime !px-4 !py-2 text-sm">{busy ? "Thinking…" : "Warden summary"}</button>
        </div>
      </div>
      {(ai || c.summary) && <p className="mt-4 whitespace-pre-line rounded-xl bg-lime-100 p-4 text-sm">{ai || c.summary}</p>}
      <ul className="mt-4 space-y-2 text-sm">{c.ts_case_notes.map((n) => <li key={n.id} className="rounded-lg bg-mist p-3"><span className="text-xs text-forest-500">{new Date(n.created_at).toLocaleString()}</span><br />{n.body}</li>)}</ul>
      <form onSubmit={addNote} className="mt-3 flex gap-2"><input className="field" placeholder="Add investigation note" value={note} onChange={(e) => setNote(e.target.value)} /><button className="btn-dark !px-4">Add</button></form>
      {err && <p role="alert" className="mt-2 text-sm text-red-700">{err}</p>}
    </div>
  );
}
