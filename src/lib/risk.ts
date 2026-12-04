import { z } from "zod";

export const HIGH_RISK = ["IR", "KP", "SY", "MM", "AF", "YE", "VE", "CU", "SD", "LY"];
const bool = z.preprocess((v) => (typeof v === "string" ? ["true", "1", "yes", "y"].includes(v.trim().toLowerCase()) : v), z.boolean());
export const txSchema = z.object({
  external_id: z.string().max(80).optional().nullable(),
  amount: z.coerce.number().positive().max(1e12),
  currency: z.string().length(3).default("USD"),
  sender: z.string().min(1).max(120),
  beneficiary: z.string().min(1).max(120),
  country: z.string().length(2).transform((s) => s.toUpperCase()),
  ip_country: z.string().length(2).transform((s) => s.toUpperCase()).optional().nullable().or(z.literal("").transform(() => null)),
  channel: z.enum(["transfer", "card", "crypto", "cash", "wallet"]).default("transfer"),
  device: z.enum(["trusted", "unknown", "emulator"]).default("trusted"),
  vpn: bool.optional().default(false),
  new_beneficiary: bool.default(false),
  occurred_at: z.string().datetime().optional(),
});
export type TxInput = z.infer<typeof txSchema>;
export type Signal = { id: string; label: string; points: number };
export type Rule = { id: string; name: string; field: string; operator: string; value: string; score: number; enabled: boolean };
export type Verdict = { score: number; decision: "approve" | "review" | "block"; signals: Signal[] };

export function decide(score: number): Verdict["decision"] { return score >= 700 ? "block" : score >= 400 ? "review" : "approve"; }

/** Deterministic scoring. `recentFromSender` = count of this sender's transactions in the previous 24h. */
export function scoreTransaction(t: TxInput, recentFromSender: number, rules: Rule[] = []): Verdict {
  const s: Signal[] = [];
  const add = (id: string, label: string, points: number, cond: boolean) => cond && s.push({ id, label, points });
  const when = new Date(t.occurred_at ?? Date.now());
  const hour = when.getUTCHours();
  add("large_amount", "Amount of 10,000 or more", 250, t.amount >= 10000);
  add("structuring", "Amount just under the 10,000 reporting threshold (structuring)", 300, t.amount >= 9000 && t.amount < 10000);
  add("high_risk_country", `Beneficiary country ${t.country} is high-risk`, 300, HIGH_RISK.includes(t.country));
  add("geo_mismatch", "IP country differs from beneficiary country", 120, !!t.ip_country && t.ip_country !== t.country);
  add("untrusted_device", "Unrecognised device", 150, t.device === "unknown");
  add("emulator", "Emulator device detected", 300, t.device === "emulator");
  add("vpn", "VPN or proxy connection", 100, t.vpn);
  add("odd_hours", "Initiated between 00:00 and 05:00 UTC", 80, hour < 5);
  add("new_beneficiary", "First payment to this beneficiary", 120, t.new_beneficiary);
  add("velocity", `${recentFromSender} other payments from this sender in 24h`, 200, recentFromSender >= 3);
  add("round_amount", "Round-number amount", 50, t.amount >= 1000 && t.amount % 1000 === 0);
  add("crypto_channel", "Crypto or cash channel", 100, t.channel === "crypto" || t.channel === "cash");
  for (const r of rules) {
    if (!r.enabled) continue;
    const v = String((t as any)[r.field] ?? "").toLowerCase(); const rv = r.value.toLowerCase();
    const hit = r.operator === "gt" ? Number(v) > Number(rv) : r.operator === "lt" ? Number(v) < Number(rv)
      : r.operator === "eq" ? v === rv : rv.split(",").map((x) => x.trim()).includes(v);
    if (hit) s.push({ id: `rule:${r.id}`, label: `Rule: ${r.name}`, points: r.score });
  }
  const score = Math.min(1000, s.reduce((a, b) => a + b.points, 0));
  return { score, decision: decide(score), signals: s };
}
export const severity = (score: number) => (score >= 700 ? "high" : score >= 550 ? "medium" : "low");
