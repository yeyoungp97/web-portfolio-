"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyFeature } from "@/lib/caseStudy";

export default function DarkFeatureBlock({ feature }: { feature: CaseStudyFeature }) {
  const { t } = useLanguage();
  const textOrder = feature.reverse ? "order-2" : "order-1";
  const imageOrder = feature.reverse ? "order-1" : "order-2";

  return (
    <div className="mt-6 grid gap-10 rounded-3xl bg-content-primary p-12 md:grid-cols-2 md:items-center md:gap-16">
      <div className={textOrder}>
        <span className="inline-block rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-content-invert-primary">
          {t(feature.tag)}
        </span>
        <h3 className="mt-4 text-h2 font-semibold text-content-invert-primary">
          {t(feature.title)}
        </h3>
        <p className="mt-3 max-w-sm text-body text-white/70">{t(feature.body)}</p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {feature.bullets.map((bullet, index) => (
            <li key={index} className="relative pl-4 text-xs text-white/60">
              <span className="absolute left-0 text-white/30">—</span>
              {t(bullet)}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`${imageOrder} flex aspect-[4/3] items-center justify-center rounded-2xl bg-white/5 text-center text-xs text-white/30`}
      >
        {t(feature.imageCaption)}
      </div>
    </div>
  );
}
