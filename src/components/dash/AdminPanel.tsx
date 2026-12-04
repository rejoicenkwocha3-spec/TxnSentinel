"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
type P = { id: string; email: string; plan: string; payment_reference: string | null; created_at: string };
export function AdminPanel() {
  const sb = supabaseBrowser(); const [rows, setRows] = useState<P[] | null>(null);
  const load = async () => { const { data, error } = await sb.rpc("admin_pending_subscriptions"); setRows(error ? null : data); };
  useEffect(() => { load(); }, []); // eslint-disable-line
  if (!rows?.length) return null;
  return (
    <div className="mt-8 rounded-2xl border border-forest/20 bg-white p-6"><h2 className="font-semibold">Admin: pending activations</h2>
      {rows.map((r) => <div key={r.id} className="mt-3 flex items-center justify-between text-sm"><span>{r.email} · {r.plan} · {r.payment_reference ?? "no ref"}</span><button className="btn-dark !px-3 !py-1.5" onClick={async () => { await sb.rpc("admin_activate_subscription", { sub_id: r.id }); load(); }}>Activate</button></div>)}</div>
  );
}
