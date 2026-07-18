"use client";

import { useLanguage } from "@/lib/i18n";
import { PROJECT_DEEP_DIVE, METHOD_COLUMNS } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";

export default function ProjectDeepDive() {
  const { t } = useLanguage();
  const project = PROJECTS[2];

  return (
    <section id="about" className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-brand-primary/10 p-8">
            <span className="text-body font-semibold text-content-secondary">
              {t(project.title)} — {t(PROJECT_DEEP_DIVE.visualPlaceholder)}
            </span>
          </div>

          <div>
            <p className="text-body font-semibold text-content-secondary">
              {t(PROJECT_DEEP_DIVE.eyebrowPrefix)} {t(project.title)}
            </p>
            <h2 className="mt-6 text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(PROJECT_DEEP_DIVE.heading)}
            </h2>
            <p className="mt-6 max-w-md text-body font-regular font-sans text-content-secondary text-balance">
              {t(project.solution)}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-border pt-8">
              {METHOD_COLUMNS.map((column) => (
                <ul key={t(column[0])} className="space-y-3">
                  {column.map((method) => (
                    <li
                      key={t(method)}
                      className="text-body font-regular text-content-secondary"
                    >
                      {t(method)}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
