"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_CASE_STUDY } from "@/lib/content";
import type { Project } from "@/lib/projects";

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const { t } = useLanguage();

  return (
    <Link href={`/projects/${project.id}`} className="group block cursor-pointer bg-surface-primary">
      <article className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-secondary transition-transform duration-400 ease-in-out group-hover:scale-[1.01]">
          <span className="text-body font-semibold text-content-secondary">
            {t(project.title)} — {t(PROJECT_CASE_STUDY.bannerPlaceholder)}
          </span>
        </div>

        <h2 className="mt-8 text-md font-semibold font-sans text-content-primary text-balance">
          {t(project.title)}
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-x-8">
          <div>
            <p className="text-body font-semibold text-content-secondary">
              {t(PROJECT_CASE_STUDY.problemLabel)}
            </p>
            <p className="mt-4 text-body font-semibold text-content-primary text-balance">
              {t(project.problem)}
            </p>
          </div>

          <div className="md:col-start-3">
            <p className="text-body font-semibold text-content-secondary">
              {t(PROJECT_CASE_STUDY.solutionLabel)}
            </p>
            <p className="mt-4 text-body font-semibold text-content-primary text-balance">
              {t(project.solution)}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
