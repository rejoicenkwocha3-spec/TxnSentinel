import { getContext } from "@/lib/data";
import { Title } from "@/components/dash/ui";
import { SettingsForm } from "@/components/dash/SettingsForm";
export default async function Page() {
  const { user } = await getContext();
  const m = user.user_metadata ?? {};
  return (<><Title sub="Manage your account.">Settings</Title><SettingsForm id={user.id} email={user.email ?? ""} name={m.full_name ?? ""} company={m.company ?? ""} /></>);
}
