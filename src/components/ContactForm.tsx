"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
export function ContactForm() {
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setS("busy");
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().from("ts_contact_messages").insert({ name: f.get("name"), email: f.get("email"), message: f.get("message") });
    if (error) { setS("err"); setMsg(error.code === "PGRST205" ? "The database is not set up yet (run supabase/schema.sql)." : error.message); } else setS("ok");
  }
  if (s === "ok") return <p className="rounded-2xl bg-lime-200 p-8 text-xl font-semibold">Thanks, your message was sent.</p>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <input name="name" className="field" placeholder="Name" required />
      <input name="email" type="email" className="field" placeholder="Work email" required />
      <textarea name="message" className="field min-h-40" placeholder="How can we help?" required />
      {s === "err" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
      <button disabled={s === "busy"} className="btn-lime disabled:opacity-60">{s === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
