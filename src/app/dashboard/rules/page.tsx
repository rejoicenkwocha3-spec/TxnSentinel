import { getContext, SetupNotice } from "@/lib/data";
import { Title } from "@/components/dash/ui";
import { RulesManager } from "@/components/dash/RulesManager";
export default async function Page() {
  const { sb, dbReady, plan } = await getContext();
  if (!dbReady) return (<><Title>Rules</Title><SetupNotice /></>);
  const { data } = await sb.from("ts_rules").select("*").order("created_at", { ascending: false });
  return (<><Title sub="Custom rules add points to the built-in risk score. 400+ is review, 700+ is block.">Rules</Title><RulesManager rules={data ?? []} max={plan?.rules ?? 2} /></>);
}
