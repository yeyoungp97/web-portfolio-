import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import FeatureTimeline from "@/components/FeatureTimeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemSolution />
        <FeatureTimeline />
      </main>
      <Footer />
    </div>
  );
}
