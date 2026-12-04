"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
export function SettingsForm({ id, name, company, email }: { id: string; name: string; company: string; email: string }) {
  const [n, setN] = useState(name); const [c, setC] = useState(company); const [pw, setPw] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function save(e: React.FormEvent) {
    e.preventDefault(); setMsg(""); setErr(""); const sb = supabaseBrowser();
    const { error } = await sb.from("ts_profiles").upsert({ id, email, full_name: n, company: c });
    if (error) return setErr(error.message);
    if (pw) { if (pw.length < 8) return setErr("Password must be at least 8 characters."); const r = await sb.auth.updateUser({ password: pw }); if (r.error) return setErr(r.error.message); setPw(""); }
    setMsg("Saved.");
  }
  return (
    <form onSubmit={save} className="max-w-lg space-y-4 rounded-2xl bg-white p-6">
      <input className="field bg-mist" value={email} disabled aria-label="Email" />
      <input className="field" placeholder="Full name" value={n} onChange={(e) => setN(e.target.value)} />
      <input className="field" placeholder="Company" value={c} onChange={(e) => setC(e.target.value)} />
      <input className="field" type="password" placeholder="New password (leave blank to keep)" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" />
      {err && <p role="alert" className="text-sm text-red-700">{err}</p>}{msg && <p role="status" className="text-sm">{msg}</p>}
      <button className="btn-lime">Save changes</button>
    </form>
  );
}
