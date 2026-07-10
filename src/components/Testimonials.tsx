"use client";

import { useLanguage } from "@/lib/i18n";
import { TESTIMONIALS, TESTIMONIAL_ITEMS } from "@/lib/content";

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) py-16 md:py-24">
        <p className="px-6 text-body font-semibold text-content-secondary md:px-20">
          {t(TESTIMONIALS.eyebrow)}
        </p>

        <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:px-20 [&::-webkit-scrollbar]:hidden">
          {TESTIMONIAL_ITEMS.map((item, index) => (
            <div
              key={index}
              className="flex w-80 shrink-0 snap-start flex-col justify-between rounded-card border border-border bg-surface-secondary p-8 md:w-96"
            >
              <p className="text-h3 font-semibold font-sans text-content-primary text-balance">
                {t(item.quote)}
              </p>
              <p className="mt-8 text-body font-semibold text-content-secondary">
                {t(item.attribution)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
