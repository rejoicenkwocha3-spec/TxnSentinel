"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { plans } from "@/lib/site";
export function BillingClient({ current, pending }: { current?: string; pending?: { plan: string } }) {
  const router = useRouter(); const [err, setErr] = useState(""); const [ref, setRef] = useState("");
  async function claim(plan: string) {
    setErr(""); const { error } = await supabaseBrowser().from("ts_subscriptions").insert({ plan, status: "pending", payment_reference: ref || null });
    if (error) setErr(error.message); else router.refresh();
  }
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">{plans.map((p) => (
        <div key={p.id} className={`rounded-2xl p-6 ${current === p.id ? "bg-forest text-white" : "bg-white"}`}>
          <h3 className="text-xl font-semibold">{p.name} {current === p.id && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-xs text-forest">Current</span>}</h3>
          <p className="mt-2 text-3xl font-semibold">${p.price}<span className="text-sm font-normal opacity-70">/mo</span></p>
          <ul className="mt-4 space-y-1 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {current !== p.id && <>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-lime mt-5 w-full justify-center">Upgrade to {p.name}</a>
            <button onClick={() => claim(p.id)} className="mt-2 w-full text-sm underline">I&apos;ve paid, request activation</button></>}
        </div>))}</div>
      <input className="field mt-4 max-w-md" placeholder="Selar order reference (optional, helps verification)" value={ref} onChange={(e) => setRef(e.target.value)} />
      {pending && <p className="mt-4 rounded-xl bg-yellow-50 p-4 text-sm">Activation requested for <b>{pending.plan}</b>. It will be switched on once the payment is verified.</p>}
      {err && <p role="alert" className="mt-4 text-sm text-red-700">{err}</p>}
    </>
  );
}
