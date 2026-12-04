import { Shell } from "@/components/Shell"; import { Index } from "@/components/PageParts"; import { platformPages } from "@/lib/site";
export const metadata = { title: "Platform | TxnSentinel" };
export default () => <Shell><Index section="Platform" title="One platform for the entire financial crime lifecycle" sub="Screening, monitoring, investigation and AI assistance sharing a single data model." pages={platformPages} /></Shell>;
