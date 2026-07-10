import type { Project } from "@/lib/projects";

export default function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="border-b border-border bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="flex aspect-video items-center justify-center rounded-3xl border border-border bg-surface-dim">
          <span className="text-label font-label uppercase text-secondary">
            {project.title} — banner placeholder
          </span>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-label font-label uppercase text-secondary">
              {project.number}a Problem
            </p>
            <p className="mt-6 text-h3 font-sans text-foreground">
              {project.problem}
            </p>
          </div>

          <div>
            <p className="text-label font-label uppercase text-secondary">
              {project.number}b Solution
            </p>
            <p className="mt-6 text-body font-sans text-secondary">
              {project.solution}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
