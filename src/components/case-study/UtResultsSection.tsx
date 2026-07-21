"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyUtResultsSection } from "@/lib/caseStudy";
import BarCompareChart from "./BarCompareChart";
import RingChart from "./RingChart";

export default function UtResultsSection({ section }: { section: CaseStudyUtResultsSection }) {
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

      <div className="mt-6 flex flex-col gap-4">
        {section.journeys.map((journey, index) => (
          <div
            key={index}
            className="grid grid-cols-1 items-center gap-6 rounded-card bg-surface-secondary p-6 md:grid-cols-[1fr_130px]"
          >
            <div>
              <p className="text-xs font-bold text-brand-primary">{t(journey.category)}</p>
              <h3 className="mt-1.5 text-h3 font-semibold text-content-primary">
                {t(journey.title)}
              </h3>
              <p className="mt-1 text-xs text-content-secondary">{t(journey.hypothesis)}</p>
              <p className="mt-2 rounded-md bg-surface-primary p-2 text-xs text-content-primary">
                {t(journey.quote)}
              </p>
              <ul className="mt-2 flex flex-col gap-1">
                {journey.checks.map((check, checkIndex) => (
                  <li key={checkIndex} className="text-[11px] text-content-secondary">
                    <span className="font-bold text-content-primary">✓</span> {t(check)}
                  </li>
                ))}
              </ul>
            </div>
            {journey.chart.type === "bar" ? (
              <BarCompareChart
                fromLabel={journey.chart.fromLabel}
                fromValue={journey.chart.fromValue}
                toValue={journey.chart.toValue}
                fromHeight={journey.chart.fromHeight}
                toHeight={journey.chart.toHeight}
              />
            ) : (
              <RingChart
                percent={journey.chart.percent}
                value={journey.chart.value}
                label={journey.chart.label}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
