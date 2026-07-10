import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

export default function ProjectGrid() {
  return (
    <section id="project" className="bg-surface-secondary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-label font-label uppercase text-content-secondary">
          03 Selected work
        </p>
        <h2 className="mt-6 max-w-xl text-h2 font-sans text-content-primary">
          A few projects worth a closer look.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-gutter md:grid-cols-3">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="group rounded-card border border-border bg-surface-primary p-8 transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-content-primary hover:shadow-card-hover"
            >
              <p className="text-label font-label uppercase text-content-secondary">
                {project.category}
              </p>
              <h3 className="mt-4 text-h3 font-sans text-content-primary">
                {project.title}
              </h3>
              <span className="mt-6 inline-flex items-center gap-1.5 text-label font-label uppercase text-content-primary opacity-0 transition-opacity group-hover:opacity-100">
                View case study
                <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
