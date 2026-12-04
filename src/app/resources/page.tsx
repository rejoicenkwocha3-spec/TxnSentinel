import { Shell } from "@/components/Shell"; import { Index } from "@/components/PageParts"; import { resourcePages } from "@/lib/site";
export const metadata = { title: "Resources | TxnSentinel" };
export default () => <Shell><Index section="Resources" title="Learn how modern risk teams work" sub="Guides, documentation and insights for fraud and AML professionals." pages={resourcePages} /></Shell>;
