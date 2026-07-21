"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyInfoCardsSection } from "@/lib/caseStudy";

export default function InfoCardsSection({ section }: { section: CaseStudyInfoCardsSection }) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {section.cards.map((card, index) => (
          <div key={index} className="flex flex-col rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-semibold text-brand-primary">{t(card.eyebrow)}</p>
            <h3 className="mt-2 text-h3 font-semibold text-content-primary">{t(card.title)}</h3>
            <div className="mt-2 flex flex-col gap-2">
              {card.body.map((paragraph, bodyIndex) => (
                <p key={bodyIndex} className="text-xs text-content-secondary">
                  {t(paragraph)}
                </p>
              ))}
            </div>
            {card.imageGrid ? (
              <div className="mt-4 grid grid-cols-3 gap-1">
                {Array.from({ length: 6 }).map((_, tileIndex) => (
                  <div key={tileIndex} className="aspect-square rounded bg-surface-primary" />
                ))}
              </div>
            ) : (
              <div className="mt-4 flex min-h-[110px] flex-1 items-center justify-center rounded-lg bg-surface-primary text-center text-[10px] text-content-secondary">
                {t(card.imageCaption)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
