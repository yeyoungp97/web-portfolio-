"use client";

import type { CaseStudySection } from "@/lib/caseStudy";
import type { Bilingual } from "@/lib/i18n";
import HeroSection from "./HeroSection";
import InfoCardsSection from "./InfoCardsSection";
import ProblemDiscoverySection from "./ProblemDiscoverySection";
import CycleSection from "./CycleSection";
import UserInterviewSection from "./UserInterviewSection";
import DarkTransitionSection from "./DarkTransitionSection";
import FeatureShowcaseSection from "./FeatureShowcaseSection";
import UtResultsSection from "./UtResultsSection";
import ResultsSummarySection from "./ResultsSummarySection";
import RetrospectiveSection from "./RetrospectiveSection";

export default function CaseStudySectionRenderer({
  section,
  title,
}: {
  section: CaseStudySection;
  title: Bilingual;
}) {
  switch (section.type) {
    case "hero":
      return <HeroSection section={section} title={title} />;
    case "infoCards":
      return <InfoCardsSection section={section} />;
    case "problemDiscovery":
      return <ProblemDiscoverySection section={section} />;
    case "cycle":
      return <CycleSection section={section} />;
    case "userInterview":
      return <UserInterviewSection section={section} />;
    case "darkTransition":
      return <DarkTransitionSection section={section} />;
    case "featureShowcase":
      return <FeatureShowcaseSection section={section} />;
    case "utResults":
      return <UtResultsSection section={section} />;
    case "resultsSummary":
      return <ResultsSummarySection section={section} />;
    case "retrospective":
      return <RetrospectiveSection section={section} />;
    default: {
      const _exhaustive: never = section;
      return _exhaustive;
    }
  }
}
