import Hero from "@/components/Hero";
import WorkCategories from "@/components/WorkCategories";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import FeatureTimeline from "@/components/FeatureTimeline";
import Testimonials from "@/components/Testimonials";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectDeepDive from "@/components/ProjectDeepDive";
import { PROJECTS } from "@/lib/projects";

export default function Home() {
  return (
    <div id="work">
      <Hero />
      <WorkCategories />
      {PROJECTS.map((project) => (
        <ProjectCaseStudy key={project.id} project={project} />
      ))}
      <FeatureTimeline />
      <ProjectGrid />
      <ProjectDeepDive />
      <Testimonials />
    </div>
  );
}
