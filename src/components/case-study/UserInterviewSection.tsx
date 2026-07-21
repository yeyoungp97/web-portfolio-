"use client";

import { useLanguage } from "@/lib/i18n";
import { CASE_STUDY_LABELS } from "@/lib/content";
import type { CaseStudyInterviewSection } from "@/lib/caseStudy";

export default function UserInterviewSection({
  section,
}: {
  section: CaseStudyInterviewSection;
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

      <div className="mt-6 rounded-card bg-surface-secondary p-6">
        <h4 className="text-xs font-bold text-content-primary">{t(CASE_STUDY_LABELS.method)}</h4>
        <p className="mt-2 text-xs text-content-secondary">{t(section.methodSummary)}</p>
        <div className="mt-4 flex gap-2.5">
          {section.methodSteps.map((step, index) => (
            <div key={index} className="flex-1 rounded-lg bg-surface-primary p-3">
              <p className="text-xs font-bold text-content-primary">{t(step.title)}</p>
              <p className="mt-1 text-[11px] text-content-secondary">{t(step.body)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-3.5">
        {section.findings.map((finding, index) => (
          <div
            key={index}
            className={`flex gap-5 rounded-card bg-surface-secondary p-6 ${
              finding.pivot ? "border border-[#c14444]" : ""
            }`}
          >
            <p
              className={`min-w-[100px] text-xs font-bold ${
                finding.pivot ? "text-[#c14444]" : "text-brand-primary"
              }`}
            >
              {t(finding.label)}
            </p>
            <div>
              <h3 className="text-h3 font-semibold text-content-primary">{t(finding.title)}</h3>
              <p className="mt-2 text-xs text-content-secondary">{t(finding.body)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
