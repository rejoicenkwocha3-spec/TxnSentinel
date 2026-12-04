import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Detail } from "@/components/PageParts";
import { platformPages } from "@/lib/site";
export const generateStaticParams = () => platformPages.map((p) => ({ slug: p.slug }));
export default function Page({ params }: { params: { slug: string } }) {
  const p = platformPages.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return <Shell><Detail p={p} section="Platform" all={platformPages} /></Shell>;
}
