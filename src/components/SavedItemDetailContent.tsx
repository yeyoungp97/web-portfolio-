"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { SavedArchiveEntry } from "@/lib/savedArchive";

const COPY = {
  back: { en: "Back to archive", ko: "아카이브로 돌아가기" },
  viewOriginal: { en: "View original", ko: "원문 보기" },
};

export default function SavedItemDetailContent({ entry }: { entry: SavedArchiveEntry }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/archive"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <p className="mt-6 text-nav font-semibold text-content-secondary uppercase">
          {entry.type}
        </p>
        <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(entry.title)}
        </h1>
        <p className="mt-6 max-w-xl text-body font-regular font-sans text-content-secondary text-balance">
          {t(entry.body)}
        </p>

        <div className="relative mt-10 aspect-[2/1] overflow-hidden rounded-3xl bg-surface-secondary">
          <img src={entry.imageUrl} alt={t(entry.title)} className="h-full w-full object-cover" />
          {entry.sourceUrl && (
            <a
              href={entry.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-surface-primary px-3.5 py-[7px] text-[13px] font-semibold text-content-primary shadow-card-hover transition-opacity hover:opacity-80"
            >
              {t(COPY.viewOriginal)}
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
