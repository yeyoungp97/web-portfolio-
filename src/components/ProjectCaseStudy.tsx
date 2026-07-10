import type { Project } from "@/lib/projects";

export default function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-surface-dim">
          <span className="text-label font-label uppercase text-secondary">
            {project.title} — banner placeholder
          </span>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-x-8">
          <div>
            <p className="text-label font-label uppercase text-secondary">
              00 Problem
            </p>
            <p className="mt-6 text-body font-sans text-secondary">
              {project.problem}
            </p>
          </div>

          <div className="md:col-start-3">
            <p className="text-label font-label uppercase text-secondary">
              01 Solution
            </p>
            <p className="mt-6 text-h3 font-sans text-foreground">
              {project.solution}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
