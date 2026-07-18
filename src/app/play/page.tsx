import { PLAY_ENTRIES } from "@/lib/play";
import PlayListContent from "@/components/PlayListContent";

export default function PlayPage() {
  return <PlayListContent entries={PLAY_ENTRIES} />;
}
