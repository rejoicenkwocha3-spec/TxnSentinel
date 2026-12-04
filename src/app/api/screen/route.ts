import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
import { scoreTransaction, severity, txSchema, type Rule } from "@/lib/risk";
import { freeLimit, plans } from "@/lib/site";

export const runtime = "nodejs";
const body = z.union([txSchema, z.array(txSchema).min(1).max(200)]);

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid transaction", details: parsed.error.flatten() }, { status: 400 });
  const items = Array.isArray(parsed.data) ? parsed.data : [parsed.data];

  // plan + usage limit
  const { data: sub, error: subErr } = await sb.from("ts_subscriptions").select("plan").eq("status", "active").order("activated_at", { ascending: false }).limit(1).maybeSingle();
  if (subErr?.code === "PGRST205") return NextResponse.json({ error: "Database not set up. Run supabase/schema.sql in the Supabase SQL editor." }, { status: 503 });
  const limit = plans.find((p) => p.id === sub?.plan)?.limit ?? freeLimit;
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await sb.from("ts_transactions").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString());
  if ((count ?? 0) + items.length > limit)
    return NextResponse.json({ error: `Monthly limit of ${limit} screenings reached. Upgrade your plan in Billing.`, code: "limit" }, { status: 402 });

  const { data: rules } = await sb.from("ts_rules").select("*").eq("enabled", true);
  const results: any[] = [];
  const seen: Record<string, number> = {};
  for (const t of items) {
    const since = new Date(Date.now() - 864e5).toISOString();
    const { count: recent } = await sb.from("ts_transactions").select("id", { count: "exact", head: true }).eq("sender", t.sender).gte("occurred_at", since);
    const v = scoreTransaction(t, (recent ?? 0) + (seen[t.sender] ?? 0), (rules ?? []) as Rule[]);
    seen[t.sender] = (seen[t.sender] ?? 0) + 1;
    const { vpn: _vpn, ...cols } = t;
    const { data: row, error } = await sb.from("ts_transactions").insert({ ...cols, user_id: user.id, score: v.score, decision: v.decision, signals: v.signals }).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    let alertId: string | null = null;
    if (v.decision !== "approve") {
      const { data: a } = await sb.from("ts_alerts").insert({ user_id: user.id, transaction_id: row.id, severity: severity(v.score), reason: v.signals.map((s) => s.label).slice(0, 3).join("; ") }).select("id").single();
      alertId = a?.id ?? null;
    }
    results.push({ id: row.id, ...v, alertId });
  }
  return NextResponse.json({ results });
}
