"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_CASE_STUDY, PROJECT_GRID } from "@/lib/content";
import { getCategoryBySlug, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const category = getCategoryBySlug(project.categorySlug);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block overflow-hidden rounded-card border border-border bg-surface-primary transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary/50 hover:shadow-card-hover"
    >
      <div className="aspect-[2/1] overflow-hidden bg-surface-secondary">
        <div className="flex h-full w-full items-center justify-center transition-transform duration-400 ease-in-out group-hover:scale-[1.03]">
          <span className="text-body font-semibold text-content-secondary">
            {t(project.title)} — {t(PROJECT_CASE_STUDY.bannerPlaceholder)}
          </span>
        </div>
      </div>

      <div className="p-6">
        {category && (
          <p className="text-nav font-semibold text-content-secondary">
            {t(category.label)}
          </p>
        )}
        <h3 className="mt-4 text-h3 font-semibold font-sans text-content-primary text-balance">
          {t(project.title)}
        </h3>
        <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-content-primary opacity-0 transition-opacity group-hover:opacity-100">
          {t(PROJECT_GRID.viewCaseStudy)}
          <ArrowUpRight size={12} />
        </span>
      </div>
    </Link>
  );
}
