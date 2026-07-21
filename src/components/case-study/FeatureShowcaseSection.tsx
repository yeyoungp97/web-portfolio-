"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyFeatureShowcaseSection } from "@/lib/caseStudy";
import DarkFeatureBlock from "./DarkFeatureBlock";

export default function FeatureShowcaseSection({
  section,
}: {
  section: CaseStudyFeatureShowcaseSection;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <p className="text-xs font-semibold text-content-secondary">{t(section.eyebrow)}</p>
      <h2 className="mt-2 text-h2 font-semibold font-sans text-content-primary text-balance">
        {t(section.heading)}
      </h2>
      {section.features.map((feature, index) => (
        <DarkFeatureBlock key={index} feature={feature} />
      ))}
    </div>
  );
}
