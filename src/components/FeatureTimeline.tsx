import { PROJECTS } from "@/lib/projects";

const STEPS = [
  {
    number: "02a",
    title: "Discover",
    description: "리서치로 진짜 문제를 정의합니다.",
  },
  {
    number: "02b",
    title: "Define",
    description: "정의된 문제를 기준으로 우선순위를 정합니다.",
  },
  {
    number: "02c",
    title: "Design",
    description: "사용자 흐름과 인터페이스를 촘촘하게 설계합니다.",
  },
  {
    number: "02d",
    title: "Validate",
    description: "프로토타입으로 가설을 빠르게 검증합니다.",
  },
  {
    number: "02e",
    title: "Ship",
    description: "완성도 있게 다듬어 릴리즈하고, 결과를 함께 돌아봅니다.",
  },
];

export default function FeatureTimeline() {
  const project = PROJECTS[1];

  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-body font-semibold opacity-70">
          02 Deep dive — {project.title}
        </p>
        <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
          한 프로젝트를 처음부터 끝까지 뜯어봅니다.
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:gap-16">
          <ol className="relative border-l border-white/20 pl-10">
            {STEPS.map((step) => (
              <li key={step.number} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full bg-white"
                />
                <p className="text-body font-semibold opacity-60">
                  {step.number}
                </p>
                <h3 className="mt-3 text-h3 font-semibold font-sans text-balance">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-24 flex aspect-[3/4] items-center justify-center rounded-card border border-white/20">
              <span className="text-body font-semibold opacity-60">
                {project.title} — process visual
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
