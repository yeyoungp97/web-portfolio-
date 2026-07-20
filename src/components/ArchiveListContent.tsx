"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { SavedArchiveEntry } from "@/lib/savedArchive";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  heading: { en: "Archive", ko: "아카이브" },
  empty: { en: "Nothing saved yet.", ko: "아직 저장된 항목이 없습니다." },
};

export default function ArchiveListContent({ entries }: { entries: SavedArchiveEntry[] }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <h1 className="mt-6 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(COPY.heading)}
        </h1>

        {entries.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                href={`/archive/${entry.id}`}
                className="group overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-[#B9B9B9] hover:shadow-card-hover"
              >
                {entry.sourceUrl ? (
                  <div className="p-6">
                    <p className="text-nav font-semibold text-content-secondary uppercase">
                      {entry.type}
                    </p>
                    <h3 className="mt-3 text-h3 font-semibold font-sans text-content-primary text-balance">
                      {t(entry.title)}
                    </h3>
                    <p className="mt-4 text-body font-regular text-content-secondary text-balance">
                      {t(entry.note)}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="aspect-[4/3] bg-surface-secondary">
                      <img
                        src={entry.imageUrl}
                        alt={t(entry.title)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <h3 className="p-6 text-h3 font-semibold font-sans text-content-primary text-balance">
                      {t(entry.title)}
                    </h3>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
