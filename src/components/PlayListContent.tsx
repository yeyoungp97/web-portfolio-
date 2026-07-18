"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  heading: { en: "Play", ko: "플레이" },
  empty: { en: "Nothing here yet.", ko: "아직 등록된 작업이 없습니다." },
};

export default function PlayListContent({ entries }: { entries: PlayEntry[] }) {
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
              <div
                key={entry.id}
                className="rounded-card p-6 transition-colors duration-200 hover:bg-surface-secondary"
              >
                <h3 className="text-h3 font-semibold font-sans text-content-primary text-balance">
                  {t(entry.title)}
                </h3>
                <p className="mt-4 text-body font-regular text-content-secondary text-balance">
                  {t(entry.description)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
