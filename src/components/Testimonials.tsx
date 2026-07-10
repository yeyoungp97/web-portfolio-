export default function Testimonials({ index }: { index: 1 | 2 }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-(--container-page) px-6 py-16 text-center md:px-20 md:py-24">
        <p className="mx-auto max-w-2xl text-h3 font-sans text-foreground">
          &ldquo;[동료 평가 {index}] 실제 인용문 플레이스홀더 — 함께 일한
          동료의 실제 코멘트로 교체 예정입니다.&rdquo;
        </p>
        <p className="mt-6 text-label font-label uppercase text-secondary">
          [동료 이름 {index}], [직책 플레이스홀더]
        </p>
      </div>
    </section>
  );
}
