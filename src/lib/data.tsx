import { supabaseServer } from "./supabase-server";
import { freeLimit, plans } from "./site";
export async function getContext() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data: sub, error } = await sb.from("ts_subscriptions").select("*").order("created_at", { ascending: false });
  const dbReady = error?.code !== "PGRST205";
  const active = sub?.find((s) => s.status === "active");
  const pending = sub?.find((s) => s.status === "pending");
  const plan = plans.find((p) => p.id === active?.plan);
  const limit = plan?.limit ?? freeLimit;
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = dbReady ? await sb.from("ts_transactions").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString()) : { count: 0 };
  return { sb, user: user!, dbReady, plan, active, pending, limit, used: count ?? 0 };
}
export const SetupNotice = () => (
  <div className="rounded-2xl border border-yellow-400 bg-yellow-50 p-6">
    <p className="font-semibold">Database setup required</p>
    <p className="mt-1 text-sm">Run <code className="rounded bg-white px-1">supabase/schema.sql</code> once in your Supabase project (SQL Editor) to create the tables and security policies. Sign-in works without it, but data features need it.</p>
  </div>
);
