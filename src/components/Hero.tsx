import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-section">
        <div className="max-w-3xl">
          <p className="text-label font-label uppercase text-secondary">
            UX Designer
          </p>
          <h1 className="mt-6 text-h1 font-sans text-foreground">
            Designing clarity out of complexity.
          </h1>
          <p className="mt-8 max-w-xl text-body font-sans text-secondary">
            안녕하세요, 사용자 리서치와 프로덕트 디자인을 넘나들며 복잡한 문제를
            단순한 경험으로 바꾸는 작업을 합니다.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-button bg-foreground px-6 py-3 text-body font-medium text-inverse transition-transform hover:scale-[1.02]"
            >
              View Work
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-button border border-border px-6 py-3 text-body font-medium text-foreground transition-colors hover:border-foreground"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
