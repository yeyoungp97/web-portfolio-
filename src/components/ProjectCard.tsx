"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_GRID } from "@/lib/content";
import { getCategoryBySlug, type Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const category = getCategoryBySlug(project.categorySlug);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group rounded-card border border-border bg-surface-primary p-8 transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary hover:shadow-card-hover"
    >
      {category && (
        <p className="text-nav font-semibold text-content-secondary">
          {t(category.label)}
        </p>
      )}
      <h3 className="mt-4 text-nav font-semibold font-sans text-content-primary text-balance">
        {t(project.title)}
      </h3>
      <p className="mt-3 text-xs font-regular font-sans text-content-secondary text-balance">
        {t(project.problem)}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-content-primary opacity-0 transition-opacity group-hover:opacity-100">
        {t(PROJECT_GRID.viewCaseStudy)}
        <ArrowUpRight size={12} />
      </span>
    </Link>
  );
}
