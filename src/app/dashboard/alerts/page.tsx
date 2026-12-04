import { getContext, SetupNotice } from "@/lib/data";
import { Badge, Title } from "@/components/dash/ui";
import { AlertActions } from "@/components/dash/AlertActions";
export default async function Page() {
  const { sb, dbReady } = await getContext();
  if (!dbReady) return (<><Title>Alerts</Title><SetupNotice /></>);
  const { data } = await sb.from("ts_alerts").select("*, ts_transactions(amount,currency,sender,score)").order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <Title sub="Transactions that scored into review or block.">Alerts</Title>
      <div className="space-y-3">
        {(data ?? []).map((a: any) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl bg-white p-5 md:flex-row md:items-center md:justify-between">
            <div><div className="flex items-center gap-2"><Badge v={a.severity} /><Badge v={a.status} /><span className="text-sm text-forest-500">{new Date(a.created_at).toLocaleString()}</span></div>
              <p className="mt-2 font-semibold">{a.transactions?.sender} · {a.transactions?.currency} {Number(a.transactions?.amount).toLocaleString()} · score {a.transactions?.score}</p>
              <p className="text-sm text-forest-500">{a.reason}</p></div>
            <AlertActions alert={a} />
          </div>))}
        {!data?.length && <p className="rounded-2xl bg-white p-10 text-center text-forest-500">No alerts. Risky transactions will appear here.</p>}
      </div>
    </>
  );
}
