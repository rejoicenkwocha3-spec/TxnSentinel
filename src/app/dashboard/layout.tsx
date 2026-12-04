import { redirect } from "next/navigation";
import { DashNav } from "@/components/dash/DashNav";
import { supabaseServer } from "@/lib/supabase-server";
export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard | TxnSentinel" };
export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { count } = await sb.from("ts_alerts").select("id", { count: "exact", head: true }).eq("status", "open");
  return (
    <div className="min-h-screen bg-mist md:flex">
      <DashNav email={user.email ?? ""} alerts={count ?? 0} />
      <main className="min-w-0 flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
