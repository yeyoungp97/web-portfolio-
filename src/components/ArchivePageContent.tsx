"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { ArchiveEntry } from "@/lib/archive";

const COPY = {
  back: { en: "Back to archive", ko: "아카이브로 돌아가기" },
};

export default function ArchivePageContent({ entry }: { entry: ArchiveEntry }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/#archive"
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
          {t(entry.description)}
        </p>
      </div>
    </div>
  );
}
