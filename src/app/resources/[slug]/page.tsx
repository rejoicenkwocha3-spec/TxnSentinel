import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Detail } from "@/components/PageParts";
import { resourcePages } from "@/lib/site";
export const generateStaticParams = () => resourcePages.map((p) => ({ slug: p.slug }));
export default function Page({ params }: { params: { slug: string } }) {
  const p = resourcePages.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <Shell><Detail p={p} section="Resources" all={resourcePages} /></Shell>;
}
