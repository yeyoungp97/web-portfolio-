"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

const COPY = {
  back: { en: "Back to play", ko: "플레이로 돌아가기" },
};

export default function PlayDetailContent({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/play"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <p className="mt-6 text-body font-semibold text-content-secondary">{t(entry.date)}</p>
        <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(entry.title)}
        </h1>
        <p className="mt-6 max-w-xl text-body font-regular font-sans text-content-secondary text-balance">
          {t(entry.description)}
        </p>

        {entry.blocks.map((block, index) =>
          block.type === "text" ? (
            <p
              key={`${entry.id}-block-${index}`}
              className="mt-10 max-w-xl text-body font-regular font-sans text-content-secondary text-balance"
            >
              {t(block.text)}
            </p>
          ) : (
            <div
              key={`${entry.id}-block-${index}`}
              className="relative mt-10 overflow-hidden rounded-3xl bg-surface-secondary"
            >
              <img src={block.imageUrl} alt="" className="h-auto w-full" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}
