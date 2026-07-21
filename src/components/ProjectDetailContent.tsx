"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_CASE_STUDY } from "@/lib/content";
import type { Project } from "@/lib/projects";
import CaseStudySectionRenderer from "@/components/case-study/CaseStudySectionRenderer";

export default function ProjectDetailContent({ project }: { project: Project }) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(PROJECT_CASE_STUDY.backToProjects)}
        </Link>

        {project.caseStudy ? (
          <div className="mt-10 flex flex-col gap-24">
            {project.caseStudy.sections.map((section, index) => (
              <CaseStudySectionRenderer key={index} section={section} title={project.title} />
            ))}
          </div>
        ) : (
          <>
            <p className="mt-6 text-body font-semibold text-content-secondary">
              {project.number}
            </p>
            <h1 className="mt-2 text-h1 font-semibold font-sans text-content-primary text-balance">
              {t(project.title)}
            </h1>

            <div className="mt-10 flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-secondary">
              <span className="text-body font-semibold text-content-secondary">
                {t(project.title)} — {t(PROJECT_CASE_STUDY.bannerPlaceholder)}
              </span>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8">
              <div>
                <p className="text-body font-semibold text-content-secondary">
                  {t(PROJECT_CASE_STUDY.problemLabel)}
                </p>
                <p className="mt-6 text-body font-semibold text-content-primary text-balance">
                  {t(project.problem)}
                </p>
              </div>

              <div className="md:col-start-3">
                <p className="text-body font-semibold text-content-secondary">
                  {t(PROJECT_CASE_STUDY.solutionLabel)}
                </p>
                <p className="mt-6 text-body font-semibold text-content-primary text-balance">
                  {t(project.solution)}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
