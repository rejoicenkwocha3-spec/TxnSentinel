import "./globals.css";
import type { Metadata, Viewport } from "next";
export const metadata: Metadata = {
  title: "TxnSentinel | AI financial crime prevention for banks and fintechs",
  description: "Real-time fraud and AML screening, case management and an AI analyst in one workspace.",
  icons: { icon: "/logo-mark.png" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
