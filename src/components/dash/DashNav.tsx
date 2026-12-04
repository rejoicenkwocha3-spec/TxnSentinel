"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Logo } from "../Logo";
const items = [["Overview", "/dashboard"], ["Transactions", "/dashboard/transactions"], ["Alerts", "/dashboard/alerts"], ["Cases", "/dashboard/cases"], ["Rules", "/dashboard/rules"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export function DashNav({ email, alerts }: { email: string; alerts: number }) {
  const path = usePathname(); const router = useRouter();
  async function out() { await supabaseBrowser().auth.signOut(); router.replace("/login"); router.refresh(); }
  return (
    <aside className="flex shrink-0 flex-col gap-1 bg-forest p-4 text-white md:sticky md:top-0 md:h-screen md:w-64 md:p-6">
      <Link href="/" className="mb-4 md:mb-8"><Logo light size={30} /></Link>
      <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Dashboard">
        {items.map(([l, h]) => {
          const on = h === "/dashboard" ? path === h : path.startsWith(h);
          return (
            <Link key={h} href={h} className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2.5 font-medium ${on ? "bg-lime text-forest" : "text-white/80 hover:bg-white/10"}`}>
              {l}{l === "Alerts" && alerts > 0 && <span className="ml-3 rounded-full bg-[#c8202f] px-2 text-xs text-white">{alerts}</span>}
            </Link>);
        })}
      </nav>
      <div className="mt-4 border-t border-white/10 pt-4 md:mt-auto">
        <p className="truncate text-sm text-white/60">{email}</p>
        <button onClick={out} className="mt-2 w-full rounded-lg border border-white/30 px-3 py-2 text-sm font-semibold hover:bg-white/10">Sign out</button>
      </div>
    </aside>
  );
}
