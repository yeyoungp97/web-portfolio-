import { ARCHIVE_ENTRIES } from "@/lib/archive";
import ArchiveListContent from "@/components/ArchiveListContent";

export default function ArchivePage() {
  return <ArchiveListContent entries={ARCHIVE_ENTRIES} />;
}
