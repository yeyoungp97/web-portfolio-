type Step = {
  number: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    number: "01a",
    title: "Discover",
    description: "리서치로 진짜 문제를 정의합니다.",
  },
  {
    number: "01b",
    title: "Define",
    description: "정의된 문제를 기준으로 우선순위를 정합니다.",
  },
  {
    number: "01c",
    title: "Design",
    description: "사용자 흐름과 인터페이스를 촘촘하게 설계합니다.",
  },
  {
    number: "01d",
    title: "Validate",
    description: "프로토타입으로 가설을 빠르게 검증합니다.",
  },
  {
    number: "02",
    title: "Ship",
    description: "완성도 있게 다듬어 릴리즈하고, 결과를 함께 돌아봅니다.",
  },
];

export default function FeatureTimeline() {
  return (
    <section id="work" className="bg-accent text-inverse">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
        <p className="text-label font-label uppercase opacity-70">
          02 Process
        </p>
        <h2 className="mt-6 max-w-xl text-h2 font-sans">
          Built through a repeatable process.
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:gap-16">
          <ol className="relative border-l border-white/20 pl-10">
            {STEPS.map((step) => (
              <li key={step.number} className="relative pb-14 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full bg-inverse"
                />
                <p className="text-label font-label uppercase opacity-60">
                  {step.number}
                </p>
                <h3 className="mt-3 text-h3 font-sans">{step.title}</h3>
                <p className="mt-2 max-w-md text-body font-sans opacity-80">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-24 flex aspect-[3/4] items-center justify-center rounded-card border border-white/20">
              <span className="text-label font-label uppercase opacity-60">
                Process visual
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
