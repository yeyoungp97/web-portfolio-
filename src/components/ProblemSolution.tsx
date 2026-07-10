export default function ProblemSolution() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-(--container-page) gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-20 md:py-24">
        <div>
          <p className="text-label font-label uppercase text-secondary">
            01 Approach
          </p>
          <p className="mt-6 text-h3 font-sans text-foreground">
            결정을 디자인합니다. 화면이 아니라, 사람들이 믿고 따라갈 수 있는
            흐름을 만듭니다.
          </p>
        </div>

        <div>
          <p className="text-label font-label uppercase text-secondary">
            00 Context
          </p>
          <p className="mt-6 text-body font-sans text-secondary">
            많은 프로덕트 팀은 리서치와 실행 사이의 간극 때문에 좋은
            인사이트가 있어도 완성도 높은 결과물로 이어지지 못합니다. 저는
            문제 정의부터 디테일한 인터랙션까지 직접 연결하며 그 간극을
            좁히는 데 집중합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
