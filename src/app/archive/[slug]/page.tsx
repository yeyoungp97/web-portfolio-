import { notFound } from "next/navigation";
import { ARCHIVE_ENTRIES, getArchiveEntryBySlug } from "@/lib/archive";
import ArchivePageContent from "@/components/ArchivePageContent";

export function generateStaticParams() {
  return ARCHIVE_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export default async function ArchiveEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getArchiveEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return <ArchivePageContent entry={entry} />;
}
