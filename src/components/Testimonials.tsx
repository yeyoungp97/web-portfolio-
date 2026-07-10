"use client";

import { useLanguage } from "@/lib/i18n";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials({ index }: { index: 1 | 2 }) {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 text-center md:px-20 md:py-24">
        <p className="mx-auto max-w-2xl text-h2 font-semibold font-sans text-content-primary text-balance">
          {t(TESTIMONIALS.quote(index))}
        </p>
        <p className="mt-6 text-body font-semibold text-content-secondary">
          {t(TESTIMONIALS.attribution(index))}
        </p>
      </div>
    </section>
  );
}
