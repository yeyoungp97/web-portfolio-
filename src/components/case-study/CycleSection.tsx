"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyCycleSection } from "@/lib/caseStudy";
import CycleLoopDiagram from "./CycleLoopDiagram";

export default function CycleSection({ section }: { section: CaseStudyCycleSection }) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <CycleLoopDiagram steps={section.steps} variant={section.variant} />

      {section.impactCards && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {section.impactCards.map((card, index) => (
            <div key={index} className="rounded-card bg-surface-secondary p-6">
              <p className="text-xs font-semibold text-content-secondary">{t(card.eyebrow)}</p>
              <h3 className="mt-1.5 text-base font-semibold text-brand-primary">
                {t(card.title)}
              </h3>
              <p className="mt-2 text-xs text-content-secondary">{t(card.body)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
