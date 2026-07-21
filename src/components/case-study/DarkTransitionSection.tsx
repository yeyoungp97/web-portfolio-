"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyDarkTransitionSection } from "@/lib/caseStudy";
import CycleLoopDiagram from "./CycleLoopDiagram";

export default function DarkTransitionSection({
  section,
}: {
  section: CaseStudyDarkTransitionSection;
}) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl bg-content-primary p-12">
      <p className="text-xs font-semibold text-white/60">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-invert-primary text-balance">
        {t(section.heading)}
      </h2>
      <p className="mt-3 max-w-xl text-body text-white/70 text-balance">{t(section.lead)}</p>

      <div className="mt-8 flex gap-4">
        {section.insights.map((insight, index) => (
          <p key={index} className="flex-1 text-center text-xs leading-relaxed text-white/80">
            {t(insight)}
          </p>
        ))}
      </div>

      <CycleLoopDiagram steps={section.cycleSteps} variant="dark" />
    </div>
  );
}
