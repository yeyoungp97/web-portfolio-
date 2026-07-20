import { notFound } from "next/navigation";
import { SAVED_ARCHIVE_ENTRIES, getSavedArchiveEntryById } from "@/lib/savedArchive";
import SavedItemDetailContent from "@/components/SavedItemDetailContent";

export function generateStaticParams() {
  return SAVED_ARCHIVE_ENTRIES.map((entry) => ({ id: entry.id }));
}

export default async function SavedArchiveItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = getSavedArchiveEntryById(id);

  if (!entry) {
    notFound();
  }

  return <SavedItemDetailContent entry={entry} />;
}
