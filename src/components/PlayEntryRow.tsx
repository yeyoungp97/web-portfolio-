"use client";

import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

export default function PlayEntryRow({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <div className="border-t border-border">
      <div className="grid grid-cols-1 gap-6 rounded-card px-6 py-10 transition-colors duration-200 hover:bg-surface-secondary md:grid-cols-2 md:items-stretch md:gap-10 md:py-16">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-body font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
        </div>
        <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-thumbnail p-6 text-center md:aspect-auto md:h-full">
          <span className="text-h2 font-semibold font-sans text-content-invert-primary text-balance">
            {t(entry.thumbnailLabel)}
          </span>
        </div>
      </div>
    </div>
  );
}
