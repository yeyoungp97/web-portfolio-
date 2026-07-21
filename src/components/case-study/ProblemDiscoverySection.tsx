"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyProblemSection } from "@/lib/caseStudy";

export default function ProblemDiscoverySection({
  section,
}: {
  section: CaseStudyProblemSection;
}) {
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
      <p className="mx-auto mt-8 max-w-2xl text-center text-h3 font-semibold text-content-primary text-balance">
        {t(section.bigQuote)}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {section.hypotheses.map((hypothesis, index) => (
          <div key={index} className="flex flex-col rounded-card bg-surface-secondary p-6">
            <p className="text-xs font-bold text-[#c14444]">{t(hypothesis.tag)}</p>
            <h3 className="mt-1.5 text-h3 font-semibold text-content-primary">
              {t(hypothesis.title)}
            </h3>
            <p className="mt-2 text-xs text-content-secondary">{t(hypothesis.body)}</p>
            <p className="mt-2 text-[10px] text-content-secondary/50">{t(hypothesis.source)}</p>
            <p className="mt-3 rounded-lg bg-surface-primary p-3 text-xs text-content-primary">
              {t(hypothesis.quote)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
