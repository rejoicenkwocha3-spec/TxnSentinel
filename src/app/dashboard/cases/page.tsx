import { getContext, SetupNotice } from "@/lib/data";
import { Title } from "@/components/dash/ui";
import { CaseCard } from "@/components/dash/CaseCard";
export default async function Page() {
  const { sb, dbReady } = await getContext();
  if (!dbReady) return (<><Title>Cases</Title><SetupNotice /></>);
  const { data } = await sb.from("ts_cases").select("*, ts_case_notes(id,body,created_at)").order("created_at", { ascending: false });
  return (<><Title sub="Investigate, annotate and close.">Cases</Title><div className="space-y-4">{(data ?? []).map((c: any) => <CaseCard key={c.id} c={c} />)}{!data?.length && <p className="rounded-2xl bg-white p-10 text-center text-forest-500">No cases yet. Open one from an alert.</p>}</div></>);
}
