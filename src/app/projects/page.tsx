import { PROJECTS } from "@/lib/projects";
import { ALL_PROJECTS } from "@/lib/content";
import ProjectListPageContent from "@/components/ProjectListPageContent";

export default function AllProjectsPage() {
  return <ProjectListPageContent heading={ALL_PROJECTS.heading} projects={PROJECTS} />;
}
