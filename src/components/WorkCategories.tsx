import { WORK_CATEGORIES } from "@/lib/projects";

export default function WorkCategories() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-10 md:px-20">
        <div className="flex flex-wrap justify-center gap-cloud md:justify-between">
          {WORK_CATEGORIES.map((category) => (
            <span
              key={category}
              className="text-label font-label uppercase text-secondary"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
