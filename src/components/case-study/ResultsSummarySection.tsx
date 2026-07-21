"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyResultsSummarySection } from "@/lib/caseStudy";
import BarCompareChart from "./BarCompareChart";
import RingChart from "./RingChart";

export default function ResultsSummarySection({
  section,
}: {
  section: CaseStudyResultsSummarySection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {section.cards.map((card, index) => (
          <div key={index} className="rounded-card bg-surface-secondary p-6">
            {card.chart.type === "bar" ? (
              <BarCompareChart
                fromLabel={card.chart.fromLabel}
                fromValue={card.chart.fromValue}
                toValue={card.chart.toValue}
                fromHeight={card.chart.fromHeight}
                toHeight={card.chart.toHeight}
              />
            ) : (
              <RingChart
                percent={card.chart.percent}
                value={card.chart.value}
                label={card.chart.label}
              />
            )}
            <p className="mt-3.5 text-xs font-bold text-content-primary">{t(card.headline)}</p>
            {card.blocks.map((block, blockIndex) => (
              <div key={blockIndex} className="mt-2.5">
                <p className="text-[10px] font-bold text-content-secondary">{t(block.label)}</p>
                <p className="mt-0.5 text-xs text-content-secondary">{t(block.text)}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-6 border-t border-border pt-4 text-center text-xs text-content-secondary">
        {t(section.limitationNote)}
      </p>
    </div>
  );
}
