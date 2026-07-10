"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import type { Category, Project } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

const COPY = {
  back: { en: "Back to work", ko: "작업으로 돌아가기" },
  empty: {
    en: "No projects in this category yet.",
    ko: "아직 이 분류에 등록된 프로젝트가 없습니다.",
  },
};

export default function CategoryPageContent({
  category,
  projects,
}: {
  category: Category;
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
          {t(category.label)}
        </h1>

        {projects.length === 0 ? (
          <p className="mt-10 text-body font-regular text-content-secondary">
            {t(COPY.empty)}
          </p>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-gutter md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
