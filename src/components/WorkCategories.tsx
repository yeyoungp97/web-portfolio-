import { WORK_CATEGORIES } from "@/lib/projects";

export default function WorkCategories() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-10 md:px-20">
        <div className="flex flex-wrap justify-start gap-x-12 gap-y-4">
          {WORK_CATEGORIES.map((category) => (
            <span
              key={category}
              className="text-body font-sans font-medium text-foreground"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
