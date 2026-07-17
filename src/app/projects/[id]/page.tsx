import { notFound } from "next/navigation";
import { PROJECTS, getProjectById } from "@/lib/projects";
import ProjectDetailContent from "@/components/ProjectDetailContent";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}
