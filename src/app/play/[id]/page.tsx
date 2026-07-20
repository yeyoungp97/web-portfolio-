import { notFound } from "next/navigation";
import { PLAY_ENTRIES, getPlayEntryById } from "@/lib/play";
import PlayDetailContent from "@/components/PlayDetailContent";

export function generateStaticParams() {
  return PLAY_ENTRIES.map((entry) => ({ id: entry.id }));
}

export default async function PlayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = getPlayEntryById(id);

  if (!entry) {
    notFound();
  }

  return <PlayDetailContent entry={entry} />;
}
