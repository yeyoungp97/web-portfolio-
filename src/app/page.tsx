import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkCategories from "@/components/WorkCategories";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import FeatureTimeline from "@/components/FeatureTimeline";
import Testimonials from "@/components/Testimonials";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectDeepDive from "@/components/ProjectDeepDive";
import Footer from "@/components/Footer";
import { PROJECTS } from "@/lib/projects";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main id="work" className="flex-1">
        <Hero />
        <WorkCategories />
        {PROJECTS.map((project) => (
          <ProjectCaseStudy key={project.id} project={project} />
        ))}
        <FeatureTimeline />
        <Testimonials index={1} />
        <ProjectGrid />
        <ProjectDeepDive />
        <Testimonials index={2} />
      </main>
      <Footer />
    </div>
  );
}
