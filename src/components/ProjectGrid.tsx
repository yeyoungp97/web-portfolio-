"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PROJECT_GRID } from "@/lib/content";
import { PROJECTS } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectGrid() {
  const { t } = useLanguage();

  return (
    <section id="project" className="bg-surface-secondary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-body font-semibold text-content-secondary">
              {t(PROJECT_GRID.eyebrow)}
            </p>
            <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(PROJECT_GRID.heading)}
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
          >
            {t(PROJECT_GRID.viewAllProjects)}
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
