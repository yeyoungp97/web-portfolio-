"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { HistoryEntry } from "@/lib/history";

const COPY = {
  back: { en: "Back to history", ko: "히스토리로 돌아가기" },
};

export default function HistoryDetailContent({ entry }: { entry: HistoryEntry }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/#history"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <p className="mt-6 text-body font-semibold text-content-secondary">{entry.year}</p>
        <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(entry.title)}
        </h1>
        <p className="mt-6 max-w-xl text-body font-regular font-sans text-content-secondary text-balance">
          {t(entry.body)}
        </p>

        <div className="relative mt-16 max-w-xl space-y-10">
          <div className="absolute top-2 bottom-2 left-[5px] w-px bg-border" />
          {entry.highlights.map((highlight, index) => (
            <div key={`${entry.slug}-highlight-${index}`} className="relative pl-8">
              <span className="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border-2 border-content-primary bg-surface-primary" />
              <p className="text-nav font-semibold text-content-secondary uppercase">
                {t(highlight.period)}
              </p>
              <h3 className="mt-2 text-h3 font-semibold font-sans text-content-primary text-balance">
                {t(highlight.title)}
              </h3>
              <p className="mt-2 text-body font-regular text-content-secondary text-balance">
                {t(highlight.description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
