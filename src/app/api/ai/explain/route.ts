import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";

export const runtime = "nodejs";
const out = z.object({ summary: z.string().min(10).max(1500), recommendation: z.enum(["approve", "review", "escalate", "block"]), next_steps: z.array(z.string()).max(5) });

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { transactionId } = await req.json().catch(() => ({}));
  if (!transactionId) return NextResponse.json({ error: "transactionId required" }, { status: 400 });
  const { data: t } = await sb.from("ts_transactions").select("*").eq("id", transactionId).single();
  if (!t) return NextResponse.json({ error: "Transaction not found" }, { status: 404 });

  const signals = (t.signals as { label: string; points: number }[]) ?? [];
  const fallback = {
    summary: `${t.currency} ${Number(t.amount).toLocaleString()} ${t.channel} from ${t.sender} to ${t.beneficiary} (${t.country}) scored ${t.score}/1000 and was marked "${t.decision}". Contributing signals: ${signals.map((s) => `${s.label} (+${s.points})`).join("; ") || "none"}.`,
    recommendation: t.decision === "block" ? "escalate" : t.decision === "review" ? "review" : "approve",
    next_steps: ["Confirm the sender's identity and source of funds", "Check prior activity with this beneficiary", "Record the outcome in the case notes"],
  } as z.infer<typeof out>;

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ source: "template", ...fallback, note: "GEMINI_API_KEY is not configured; this is a deterministic summary." });

  try {
    const prompt = `You are a financial-crime analyst assistant. Using ONLY the data below, respond as JSON {"summary": string, "recommendation": "approve"|"review"|"escalate"|"block", "next_steps": string[]}. Do not invent facts.\nTransaction: ${JSON.stringify({ amount: t.amount, currency: t.currency, channel: t.channel, country: t.country, ip_country: t.ip_country, device: t.device, new_beneficiary: t.new_beneficiary, score: t.score, decision: t.decision, signals })}`;
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-2.0-flash"}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
    });
    if (!r.ok) throw new Error(`Gemini ${r.status}`);
    const j = await r.json();
    const parsed = out.parse(JSON.parse(j.candidates[0].content.parts[0].text));
    return NextResponse.json({ source: "gemini", ...parsed });
  } catch (e: any) {
    return NextResponse.json({ source: "template", ...fallback, note: `AI unavailable (${e.message}); showing deterministic summary.` });
  }
}
