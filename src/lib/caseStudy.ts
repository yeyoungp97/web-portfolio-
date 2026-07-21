import type { Bilingual } from "@/lib/i18n";

export type CaseStudyMetaItem = { label: Bilingual; value: Bilingual };

export type CaseStudyChart =
  | {
      type: "bar";
      fromLabel: Bilingual;
      fromValue: Bilingual;
      toValue: Bilingual;
      fromHeight: number;
      toHeight: number;
    }
  | { type: "ring"; percent: number; value: Bilingual; label: Bilingual };

export type CaseStudyHeroSection = {
  type: "hero";
  badge: Bilingual;
  lead: Bilingual;
  meta: CaseStudyMetaItem[];
  linkLabel: Bilingual;
  linkUrl: string;
  processSteps: Bilingual[];
  loopBetween: [number, number];
  heroImageCaption: Bilingual;
};

export type CaseStudyInfoCard = {
  eyebrow: Bilingual;
  title: Bilingual;
  body: Bilingual[];
  imageCaption: Bilingual;
  imageGrid?: boolean;
};

export type CaseStudyInfoCardsSection = {
  type: "infoCards";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyInfoCard[];
};

export type CaseStudyHypothesis = {
  tag: Bilingual;
  title: Bilingual;
  body: Bilingual;
  source: Bilingual;
  quote: Bilingual;
};

export type CaseStudyProblemSection = {
  type: "problemDiscovery";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  bigQuote: Bilingual;
  hypotheses: CaseStudyHypothesis[];
};

export type CaseStudyCycleStep = { badge: Bilingual; title: Bilingual; body: Bilingual };
export type CaseStudyImpactCard = { eyebrow: Bilingual; title: Bilingual; body: Bilingual };

export type CaseStudyCycleSection = {
  type: "cycle";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  steps: CaseStudyCycleStep[];
  impactCards?: CaseStudyImpactCard[];
  variant: "light" | "dark";
};

export type CaseStudyMethodStep = { title: Bilingual; body: Bilingual };
export type CaseStudyFinding = {
  label: Bilingual;
  title: Bilingual;
  body: Bilingual;
  pivot?: boolean;
};

export type CaseStudyInterviewSection = {
  type: "userInterview";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  methodSummary: Bilingual;
  methodSteps: CaseStudyMethodStep[];
  findings: CaseStudyFinding[];
};

export type CaseStudyDarkTransitionSection = {
  type: "darkTransition";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  insights: Bilingual[];
  cycleSteps: CaseStudyCycleStep[];
};

export type CaseStudyFeature = {
  tag: Bilingual;
  title: Bilingual;
  body: Bilingual;
  bullets: Bilingual[];
  imageCaption: Bilingual;
  reverse: boolean;
};

export type CaseStudyFeatureShowcaseSection = {
  type: "featureShowcase";
  eyebrow: Bilingual;
  heading: Bilingual;
  features: CaseStudyFeature[];
};

export type CaseStudyJourney = {
  category: Bilingual;
  title: Bilingual;
  hypothesis: Bilingual;
  quote: Bilingual;
  checks: Bilingual[];
  chart: CaseStudyChart;
};

export type CaseStudyUtResultsSection = {
  type: "utResults";
  eyebrow: Bilingual;
  heading: Bilingual;
  lead: Bilingual;
  journeys: CaseStudyJourney[];
};

export type CaseStudyResultBlock = { label: Bilingual; text: Bilingual };
export type CaseStudyResultCard = {
  chart: CaseStudyChart;
  headline: Bilingual;
  blocks: CaseStudyResultBlock[];
};

export type CaseStudyResultsSummarySection = {
  type: "resultsSummary";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyResultCard[];
  limitationNote: Bilingual;
};

export type CaseStudyReviewCard = {
  who: Bilingual;
  headline: Bilingual;
  blocks: CaseStudyResultBlock[];
  imageCaptions?: Bilingual[];
};

export type CaseStudyRetrospectiveSection = {
  type: "retrospective";
  eyebrow: Bilingual;
  heading: Bilingual;
  cards: CaseStudyReviewCard[];
};

export type CaseStudySection =
  | CaseStudyHeroSection
  | CaseStudyInfoCardsSection
  | CaseStudyProblemSection
  | CaseStudyCycleSection
  | CaseStudyInterviewSection
  | CaseStudyDarkTransitionSection
  | CaseStudyFeatureShowcaseSection
  | CaseStudyUtResultsSection
  | CaseStudyResultsSummarySection
  | CaseStudyRetrospectiveSection;

export type CaseStudyContent = { sections: CaseStudySection[] };
