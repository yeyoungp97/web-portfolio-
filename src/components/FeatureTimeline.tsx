"use client";

import { useLanguage } from "@/lib/i18n";
import { FEATURE_TIMELINE, PROCESS_STEPS } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";

export default function FeatureTimeline() {
  const { t } = useLanguage();
  const project = PROJECTS[1];

  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-body font-semibold opacity-70">
          {t(FEATURE_TIMELINE.eyebrowPrefix)} {t(project.title)}
        </p>
        <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
          {t(FEATURE_TIMELINE.heading)}
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:gap-16">
          <ol className="relative border-l border-white/20 pl-10">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full bg-white"
                />
                <p className="text-body font-semibold opacity-60">{step.number}</p>
                <h3 className="mt-3 text-h3 font-semibold font-sans text-balance">
                  {t(step.title)}
                </h3>
                <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                  {t(step.description)}
                </p>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-24 flex aspect-[3/4] items-center justify-center rounded-card border border-white/20">
              <span className="text-body font-semibold opacity-60">
                {t(project.title)} — {t(FEATURE_TIMELINE.visualPlaceholder)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
