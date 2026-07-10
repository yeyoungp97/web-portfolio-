import { PROJECTS } from "@/lib/projects";

const METHOD_COLUMNS: [string[], string[]] = [
  ["User interviews", "Usability testing", "Design iterations", "Stakeholder review"],
  ["Journey mapping", "Prototype testing", "A/B testing", "Metrics tracking"],
];

export default function ProjectDeepDive() {
  const project = PROJECTS[2];

  return (
    <section id="about" className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-brand-primary/10 p-8">
            <span className="text-body font-semibold text-content-secondary">
              {project.title} — detail visual
            </span>
          </div>

          <div>
            <p className="text-body font-semibold text-content-secondary">
              04 Key learnings — {project.title}
            </p>
            <h2 className="mt-6 text-h2 font-semibold font-sans text-content-primary text-balance">
              결과보다 과정에서 배운 것을 남깁니다.
            </h2>
            <p className="mt-6 max-w-md text-body font-regular font-sans text-content-secondary text-balance">
              {project.solution}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-border pt-8">
              {METHOD_COLUMNS.map((column) => (
                <ul key={column[0]} className="space-y-3">
                  {column.map((method) => (
                    <li
                      key={method}
                      className="text-body font-regular text-content-secondary"
                    >
                      {method}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
