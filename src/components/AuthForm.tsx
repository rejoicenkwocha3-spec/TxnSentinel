"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Sign in to your TxnSentinel workspace.", cta: "Sign in" },
  signup: { title: "Create your workspace", sub: "Start screening transactions in minutes.", cta: "Get started" },
  forgot: { title: "Reset your password", sub: "We'll email you a secure reset link.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", cta: "Update password" },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const c = copy[mode];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setInfo(""); setBusy(true);
    const sb = supabaseBrowser();
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(params.get("next") || "/dashboard"); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({
          email, password,
          options: { data: { full_name: name, company }, emailRedirectTo: `${location.origin}/dashboard` },
        });
        if (error) throw error;
        if (data.session) { router.replace("/dashboard"); router.refresh(); }
        else setInfo("Account created. Check your email to confirm your address, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
        if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        router.replace("/dashboard"); router.refresh();
      }
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-16">
        <Link href="/" className="mb-10"><Logo /></Link>
        <h1 className="text-4xl font-semibold tracking-tight">{c.title}</h1>
        <p className="mt-2 text-forest-500">{c.sub}</p>
        <form onSubmit={submit} className="mt-8 max-w-md space-y-4" noValidate={false}>
          {mode === "signup" && (
            <>
              <input className="field" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
              <input className="field" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
            </>
          )}
          {mode !== "reset" && (
            <input className="field" type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          )}
          {mode !== "forgot" && (
            <input className="field" type="password" placeholder={mode === "reset" ? "New password" : "Password"} value={password}
              onChange={(e) => setPassword(e.target.value)} required minLength={mode === "login" ? undefined : 8}
              autoComplete={mode === "login" ? "current-password" : "new-password"} />
          )}
          {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          {info && <p role="status" className="rounded-lg bg-lime-200 px-4 py-3 text-sm">{info}</p>}
          <button disabled={busy} className="btn-lime w-full justify-center disabled:opacity-60">{busy ? "Please wait…" : c.cta}</button>
        </form>
        <div className="mt-6 space-y-2 text-sm">
          {mode === "login" && (<>
            <p><Link className="underline" href="/forgot-password">Forgot your password?</Link></p>
            <p>New here? <Link className="font-semibold underline" href="/signup">Get started</Link></p></>)}
          {mode === "signup" && <p>Already have an account? <Link className="font-semibold underline" href="/login">Sign in</Link></p>}
          {mode === "forgot" && <p><Link className="underline" href="/login">Back to sign in</Link></p>}
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-forest lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#a794ff_0,transparent_45%),radial-gradient(circle_at_80%_80%,#4027c1_0,transparent_50%)] opacity-60" />
        <div className="relative flex h-full flex-col justify-end p-14 text-white">
          <p className="text-4xl font-semibold leading-tight">Keep the world&apos;s money moving safely.</p>
          <p className="mt-4 max-w-md text-white/70">Real-time fraud and AML screening, case management and an AI analyst, in one workspace.</p>
        </div>
      </div>
    </div>
  );
}
