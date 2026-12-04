"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
export function AlertActions({ alert }: { alert: { id: string; transaction_id: string; severity: string; reason: string | null; status: string } }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function act(kind: "dismiss" | "case") {
    setBusy(true); setErr(""); const sb = supabaseBrowser();
    if (kind === "dismiss") { const { error } = await sb.from("ts_alerts").update({ status: "dismissed" }).eq("id", alert.id); if (error) setErr(error.message); }
    else {
      const { error } = await sb.from("ts_cases").insert({ alert_id: alert.id, transaction_id: alert.transaction_id, title: alert.reason?.slice(0, 80) || "Flagged transaction", priority: alert.severity, status: "open" });
      if (error) setErr(error.message); else await sb.from("ts_alerts").update({ status: "escalated" }).eq("id", alert.id);
    }
    setBusy(false); router.refresh();
  }
  if (alert.status !== "open") return null;
  return (<div className="flex flex-wrap items-center gap-2"><button disabled={busy} onClick={() => act("case")} className="btn-dark !px-4 !py-2 text-sm">Open case</button><button disabled={busy} onClick={() => act("dismiss")} className="btn-line !px-4 !py-2 text-sm">Dismiss</button>{err && <span className="text-sm text-red-700">{err}</span>}</div>);
}
