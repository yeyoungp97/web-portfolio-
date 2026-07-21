"use client";

import { useLanguage } from "@/lib/i18n";
import type { CaseStudyCycleStep } from "@/lib/caseStudy";

const STROKE_COLOR = "#28775c";

export default function CycleLoopDiagram({
  steps,
  variant,
}: {
  steps: CaseStudyCycleStep[];
  variant: "light" | "dark";
}) {
  const { t } = useLanguage();
  const titleClass =
    variant === "dark"
      ? "mt-2.5 text-base font-semibold text-content-invert-primary"
      : "mt-2.5 text-base font-semibold text-content-primary";
  const bodyClass =
    variant === "dark"
      ? "mt-1.5 px-2 text-xs text-white/60"
      : "mt-1.5 px-2 text-xs text-content-secondary";

  return (
    <div className="relative mt-14 py-9">
      <svg
        className="pointer-events-none absolute top-1/2 -left-6 -right-6 h-[220px] -translate-y-1/2 overflow-visible"
        viewBox="0 0 900 220"
        preserveAspectRatio="none"
      >
        <path
          d="M320,0 L580,0 A110,110 0 0,1 580,220 L320,220 A110,110 0 0,1 320,0"
          stroke={STROKE_COLOR}
          strokeWidth="1.5"
          strokeDasharray="4 6"
          fill="none"
        />
        <polygon points="470,-7 470,7 454,0" fill={STROKE_COLOR} />
        <polygon points="430,213 430,227 446,220" fill={STROKE_COLOR} />
        <polygon points="203,95 217,95 210,111" fill={STROKE_COLOR} />
        <polygon points="683,109 697,109 690,125" fill={STROKE_COLOR} />
      </svg>
      <div className="relative z-10 flex gap-6 px-7">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 text-center">
            <span className="inline-block rounded-full bg-brand-primary px-2.5 py-0.5 text-[10px] font-bold text-content-invert-primary">
              {t(step.badge)}
            </span>
            <h4 className={titleClass}>{t(step.title)}</h4>
            <p className={bodyClass}>{t(step.body)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
