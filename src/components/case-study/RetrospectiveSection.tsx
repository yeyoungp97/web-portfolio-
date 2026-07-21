"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyRetrospectiveSection } from "@/lib/caseStudy";

export default function RetrospectiveSection({
  section,
}: {
  section: CaseStudyRetrospectiveSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {section.cards.map((card, index) => (
          <div key={index} className="rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-bold text-brand-primary">{t(card.who)}</p>
            <p className="mt-3 text-h3 font-semibold text-content-primary text-balance">
              {t(card.headline)}
            </p>
            {card.blocks.map((block, blockIndex) => (
              <div key={blockIndex} className="mt-3">
                <p className="text-[10px] font-bold text-content-secondary">{t(block.label)}</p>
                <p className="mt-0.5 text-xs text-content-secondary">{t(block.text)}</p>
              </div>
            ))}
            {card.imageCaptions && (
              <div className="mt-3.5 flex gap-2.5">
                {card.imageCaptions.map((caption, captionIndex) => (
                  <div
                    key={captionIndex}
                    className="flex aspect-[4/3] flex-1 items-center justify-center rounded-lg bg-surface-primary p-2 text-center text-[10px] text-content-secondary"
                  >
                    {t(caption)}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
