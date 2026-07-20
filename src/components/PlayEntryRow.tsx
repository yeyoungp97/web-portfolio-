"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

export default function PlayEntryRow({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <Link href={`/play/${entry.id}`} className="block border-t border-border">
      <div className="grid grid-cols-1 gap-6 rounded-card px-6 py-10 transition-colors duration-200 hover:bg-surface-secondary md:grid-cols-2 md:gap-10 md:py-16">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-md font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-sm font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-caption font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
        </div>
        <div className="aspect-[2/1] overflow-hidden rounded-3xl bg-thumbnail">
          <img
            src={entry.thumbnailImageUrl}
            alt={t(entry.title)}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </Link>
  );
}
