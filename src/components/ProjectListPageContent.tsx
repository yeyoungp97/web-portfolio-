"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage, type Bilingual } from "@/lib/i18n";
import { CATEGORIES, getCategoryCount, type Project } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
  empty: {
    en: "No projects yet.",
    ko: "아직 등록된 프로젝트가 없습니다.",
  },
};

export default function ProjectListPageContent({
  heading,
  projects,
}: {
  heading: Bilingual;
  projects: Project[];
}) {
  const { t } = useLanguage();

  return (
    <div className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          {t(COPY.back)}
        </Link>

        <h1 className="mt-6 text-h1 font-semibold font-sans text-content-primary text-balance">
          {t(heading)}
        </h1>

        <nav className="mt-8 flex flex-wrap justify-start gap-x-8 gap-y-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="text-body font-medium font-sans text-content-primary transition-opacity hover:opacity-70"
            >
              {t(category.label)} ({getCategoryCount(category.slug)})
            </Link>
          ))}
        </nav>

        {projects.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
