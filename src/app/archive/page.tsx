import { SAVED_ARCHIVE_ENTRIES } from "@/lib/savedArchive";
import ArchiveListContent from "@/components/ArchiveListContent";

export default function ArchivePage() {
  return <ArchiveListContent entries={SAVED_ARCHIVE_ENTRIES} />;
}
