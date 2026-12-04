import { getContext, SetupNotice } from "@/lib/data";
import { Stat, Title } from "@/components/dash/ui";
import { BillingClient } from "@/components/dash/BillingClient";
import { AdminPanel } from "@/components/dash/AdminPanel";
export default async function Page() {
  const { dbReady, plan, active, pending, used, limit } = await getContext();
  if (!dbReady) return (<><Title>Billing</Title><SetupNotice /></>);
  return (
    <>
      <Title sub="Plans activate after payment is verified by our team, not by a redirect.">Billing & usage</Title>
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><Stat label="Current plan" value={plan?.name ?? "Free trial"} sub={active ? `Since ${new Date(active.activated_at).toLocaleDateString()}` : undefined} /><Stat label="Screenings used" value={`${used} / ${limit}`} /><Stat label="Remaining" value={Math.max(0, limit - used)} /></div>
      <div className="mb-6 h-3 overflow-hidden rounded-full bg-sage"><div className="h-3 bg-forest" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>
      <BillingClient current={plan?.id} pending={pending ? { plan: pending.plan } : undefined} />
      <AdminPanel />
    </>
  );
}
