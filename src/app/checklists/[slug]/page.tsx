import { notFound } from "next/navigation";
import { CHECKLISTS } from "@/data/schemes";
import { DocumentChecklist } from "@/components/DocumentChecklist";

export function generateStaticParams() {
  return CHECKLISTS.map((item) => ({ slug: item.slug }));
}

export default async function ChecklistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = CHECKLISTS.find((item) => item.slug === slug);

  if (!data) notFound();

  return <DocumentChecklist data={data} />;
}
