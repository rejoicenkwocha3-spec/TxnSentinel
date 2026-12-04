import { getContext, SetupNotice } from "@/lib/data";
import { Badge, Title } from "@/components/dash/ui";
import { ScreenPanel } from "@/components/dash/ScreenPanel";
export default async function Page() {
  const { sb, dbReady, used, limit } = await getContext();
  if (!dbReady) return (<><Title>Transactions</Title><SetupNotice /></>);
  const { data } = await sb.from("ts_transactions").select("*").order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <Title sub={`${used} of ${limit} screenings used this month`}>Transactions</Title>
      <ScreenPanel />
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-forest-500"><tr>{["When", "Sender → Beneficiary", "Amount", "Country", "Channel", "Score", "Decision"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>{(data ?? []).map((t) => (
            <tr key={t.id} className="border-t border-forest/10"><td className="px-4 py-3">{new Date(t.created_at).toLocaleString()}</td><td className="px-4 py-3">{t.sender} → {t.beneficiary}</td><td className="px-4 py-3">{t.currency} {Number(t.amount).toLocaleString()}</td><td className="px-4 py-3">{t.country}</td><td className="px-4 py-3">{t.channel}</td><td className="px-4 py-3 font-semibold">{t.score}</td><td className="px-4 py-3"><Badge v={t.decision} /></td></tr>))}
          </tbody>
        </table>
        {!data?.length && <p className="p-10 text-center text-forest-500">No transactions yet.</p>}
      </div>
    </>
  );
}
