import { notFound } from "next/navigation";
import { HISTORY_ENTRIES, getHistoryEntryBySlug } from "@/lib/history";
import HistoryDetailContent from "@/components/HistoryDetailContent";

export function generateStaticParams() {
  return HISTORY_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export default async function HistoryEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getHistoryEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return <HistoryDetailContent entry={entry} />;
}
