import Link from "next/link";
import { getContext, SetupNotice } from "@/lib/data";
import { Badge, Stat, Title } from "@/components/dash/ui";
import { ScoreChart } from "@/components/dash/ScoreChart";

export default async function Overview() {
  const { sb, user, dbReady, plan, limit, used } = await getContext();
  if (!dbReady) return (<><Title sub={`Signed in as ${user.email}`}>Welcome to TxnSentinel</Title><SetupNotice /></>);
  const { data: tx } = await sb.from("ts_transactions").select("id,amount,currency,sender,score,decision,created_at").order("created_at", { ascending: false }).limit(500);
  const all = tx ?? [];
  const bands = Array.from({ length: 10 }, (_, i) => ({ band: `${i * 100}`, count: all.filter((t) => Math.min(9, Math.floor(t.score / 100)) === i).length }));
  const flagged = all.filter((t) => t.decision !== "approve").length;
  const { count: open } = await sb.from("ts_alerts").select("id", { count: "exact", head: true }).eq("status", "open");
  const { count: cases } = await sb.from("ts_cases").select("id", { count: "exact", head: true }).neq("status", "closed");
  return (
    <>
      <Title sub={`Plan: ${plan?.name ?? "Free trial"} · ${used}/${limit} screenings used this month`}>Overview</Title>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Transactions screened" value={all.length} /><Stat label="Flagged" value={flagged} sub={all.length ? `${Math.round((flagged / all.length) * 100)}% of volume` : undefined} />
        <Stat label="Open alerts" value={open ?? 0} /><Stat label="Open cases" value={cases ?? 0} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 xl:col-span-2"><h2 className="mb-4 text-lg font-semibold">Risk score distribution</h2>
          {all.length ? <ScoreChart data={bands} /> : <p className="py-16 text-center text-forest-500">No data yet. <Link className="underline" href="/dashboard/transactions">Screen your first transaction</Link>.</p>}</div>
        <div className="rounded-2xl bg-white p-6"><h2 className="mb-4 text-lg font-semibold">Recent activity</h2>
          <ul className="space-y-3">{all.slice(0, 6).map((t) => <li key={t.id} className="flex items-center justify-between text-sm"><span className="truncate pr-2">{t.sender} · {t.currency} {Number(t.amount).toLocaleString()}</span><Badge v={t.decision} /></li>)}</ul>
          {!all.length && <p className="text-sm text-forest-500">Nothing yet.</p>}</div>
      </div>
    </>
  );
}
