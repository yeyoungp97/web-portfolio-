"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ARCHIVE_TIMELINE } from "@/lib/content";
import { ARCHIVE_ENTRIES } from "@/lib/archive";

export default function FeatureTimeline() {
  const { t } = useLanguage();

  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-body font-semibold opacity-70">{t(ARCHIVE_TIMELINE.eyebrow)}</p>
        <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
          {t(ARCHIVE_TIMELINE.heading)}
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:gap-16">
          <ol className="relative border-l border-white/20 pl-10">
            {ARCHIVE_ENTRIES.map((entry) => (
              <li key={entry.slug} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full bg-white"
                />
                <Link href={`/archive/${entry.slug}`} className="group block">
                  <p className="text-body font-semibold opacity-60">{entry.year}</p>
                  <h3 className="mt-3 flex items-center gap-1.5 text-h3 font-semibold font-sans text-balance">
                    {t(entry.title)}
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                    {t(entry.description)}
                  </p>
                </Link>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-[calc(50vh+1.75rem)] -translate-y-1/2 flex aspect-[3/4] items-center justify-center rounded-card border border-white/20">
              <span className="text-body font-semibold opacity-60">
                {t(ARCHIVE_TIMELINE.visualPlaceholder)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
