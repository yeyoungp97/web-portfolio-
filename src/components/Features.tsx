import { PenTool, Search, LayoutGrid, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: PenTool,
    title: "Product Design",
    description:
      "아이디어부터 출시까지, 사용자 흐름과 인터페이스를 촘촘하게 설계합니다.",
  },
  {
    icon: Search,
    title: "UX Research",
    description:
      "정성·정량 리서치를 통해 문제의 본질을 찾고 의사결정 근거를 만듭니다.",
  },
  {
    icon: LayoutGrid,
    title: "Design Systems",
    description:
      "일관된 컴포넌트와 토큰으로 팀이 빠르게 확장할 수 있는 기반을 만듭니다.",
  },
];

export default function Features() {
  return (
    <section id="work" className="bg-surface-dim">
      <div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-section">
        <h2 className="max-w-xl text-h2 font-sans text-foreground">
          What I focus on
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-gutter md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-card border border-border bg-background p-8 shadow-none transition-[border-color,box-shadow] duration-400 ease-in-out hover:border-foreground hover:shadow-card-hover"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-surface-dim text-foreground">
                <Icon size={22} />
              </div>
              <h3 className="mt-6 text-h3 font-sans text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-body font-sans text-secondary">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
