import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Detail } from "@/components/PageParts";
import { solutionPages } from "@/lib/site";
export const generateStaticParams = () => solutionPages.map((p) => ({ slug: p.slug }));
export default function Page({ params }: { params: { slug: string } }) {
  const p = solutionPages.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <Shell><Detail p={p} section="Solutions" all={solutionPages} /></Shell>;
}
