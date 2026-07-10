export default function Hero() {
  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) px-6 pt-8 pb-10 md:px-20 md:pt-12 md:pb-12">
        <h1 className="max-w-2xl text-h1 font-sans text-content-primary">
          YeYoung Paeng
        </h1>
        <p className="mt-8 max-w-md text-body font-sans text-content-secondary">
          안녕하세요, 사용자 리서치와 프로덕트 디자인을 넘나들며 복잡한 문제를
          단순한 경험으로 바꾸는 작업을 합니다.
        </p>

        <div className="mt-10 flex max-w-md items-center gap-2 rounded-button border border-border bg-white p-1.5">
          <input
            type="text"
            placeholder="What do you want to know about me?"
            className="w-full bg-transparent pl-4 text-body font-sans text-content-secondary placeholder:text-content-secondary focus:outline-none"
          />
          <button
            type="button"
            className="flex-shrink-0 rounded-button bg-content-primary px-6 py-3 text-body font-medium text-content-invert-primary transition-colors hover:bg-[#333333]"
          >
            Ask
          </button>
        </div>
      </div>
    </section>
  );
}
