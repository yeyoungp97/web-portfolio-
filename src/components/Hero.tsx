import { Search } from "lucide-react";

export default function Hero() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 pt-16 pb-16 md:px-20 md:pt-24 md:pb-24">
        <div className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-12">
          <div className="hidden flex-col items-start gap-3 md:flex">
            <span className="rounded-button border border-border px-4 py-2 text-label font-label uppercase text-secondary">
              Available for work
            </span>
            <span className="text-label font-label uppercase text-secondary">
              Seoul, KR
            </span>
          </div>

          <div className="text-left md:text-right">
            <p className="text-label font-label uppercase text-secondary">
              UX Designer
            </p>
            <h1 className="mt-6 text-h1 font-sans text-foreground">
              YeYoung Paeng
            </h1>
            <p className="mt-8 text-body font-sans text-secondary md:ml-auto md:max-w-xl">
              안녕하세요, 사용자 리서치와 프로덕트 디자인을 넘나들며 복잡한 문제를
              단순한 경험으로 바꾸는 작업을 합니다.
            </p>

            <div className="mt-10 flex items-center gap-2 rounded-button border border-border bg-background p-2 md:ml-auto md:max-w-lg">
              <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-button bg-foreground text-inverse">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="What do you want to know about me?"
                className="w-full bg-transparent px-2 text-body font-sans text-secondary placeholder:text-secondary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
