import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug, getProjectsByCategory } from "@/lib/projects";
import ProjectListPageContent from "@/components/ProjectListPageContent";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const projects = getProjectsByCategory(slug);

  return <ProjectListPageContent heading={category.label} projects={projects} />;
}
