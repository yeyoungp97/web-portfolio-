"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";
import type { CaseStudyHeroSection } from "@/lib/caseStudy";
import ProcessLoopDiagram from "./ProcessLoopDiagram";

export default function HeroSection({
  section,
  title,
}: {
  section: CaseStudyHeroSection;
  title: Bilingual;
}) {
  const { t } = useLanguage();

  return (
    <div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3 py-1.5 text-xs font-semibold text-content-invert-primary">
        {t(section.badge)}
      </span>
      <h1 className="mt-4 text-h1 font-semibold font-sans text-content-primary text-balance">
        {t(title)}
      </h1>
      <p className="mt-4 max-w-xl text-body text-content-secondary text-balance">
        {t(section.lead)}
      </p>

      <div className="mt-8 flex flex-wrap gap-7 border-t border-border pt-6">
        {section.meta.map((item, index) => (
          <div key={index} className="max-w-[260px]">
            <p className="text-xs text-content-secondary">{t(item.label)}</p>
            <p className="mt-1 text-sm leading-relaxed font-semibold text-content-primary">
              {t(item.value)}
            </p>
          </div>
        ))}
        <a href={section.linkUrl} target="_blank" rel="noopener noreferrer" className="max-w-[260px]">
          <p className="text-xs text-content-secondary">{t(section.linkLabel)}</p>
          <p className="mt-1 text-sm font-semibold text-content-primary underline">
            {section.linkUrl}
          </p>
        </a>
      </div>

      <ProcessLoopDiagram steps={section.processSteps} loopBetween={section.loopBetween} />

      <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-secondary text-body text-content-secondary">
        {t(section.heroImageCaption)}
      </div>
    </div>
  );
}
