import { Shell } from "@/components/Shell"; import { Index } from "@/components/PageParts"; import { solutionPages } from "@/lib/site";
export const metadata = { title: "Solutions | TxnSentinel" };
export default () => <Shell><Index section="Solutions" title="Built for every team that moves money" sub="From banks to fintechs, choose the controls that match your risk." pages={solutionPages} /></Shell>;
