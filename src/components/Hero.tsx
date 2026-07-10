"use client";

import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { HERO } from "@/lib/content";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 pt-8 pb-10 md:px-20 md:pt-12 md:pb-12">
        <h1 className="max-w-2xl text-balance text-h1 font-semibold font-sans text-content-primary">
          YeYoung Paeng
        </h1>
        <p className="mt-8 max-w-md text-body font-regular font-sans text-content-secondary">
          {t(HERO.intro)}
        </p>

        <div className="mt-10 flex max-w-md items-center gap-2 rounded-button border border-border bg-white p-1.5">
          <input
            type="text"
            placeholder={t(HERO.searchPlaceholder)}
            className="min-w-0 flex-1 bg-transparent pl-4 text-[16px] font-semibold font-sans text-content-primary placeholder:text-content-secondary placeholder:font-regular focus:outline-none"
          />
          <button
            type="button"
            aria-label={t(HERO.searchAria)}
            className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-button bg-content-primary text-content-invert-primary transition-colors hover:bg-[#333333]"
          >
            <Search size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
