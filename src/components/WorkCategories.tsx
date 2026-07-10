"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { CATEGORIES, getCategoryCount } from "@/lib/projects";

export default function WorkCategories() {
  const { t } = useLanguage();

  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-10 md:px-20">
        <nav className="flex flex-wrap justify-start gap-x-12 gap-y-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="text-body font-medium font-sans text-content-primary transition-opacity hover:opacity-70"
            >
              {t(category.label)} ({getCategoryCount(category.slug)})
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
