import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "reset-password | TxnSentinel" };
export default function Page() { return <Suspense><AuthForm mode="reset" /></Suspense>; }
