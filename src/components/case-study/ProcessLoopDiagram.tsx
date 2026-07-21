"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function ProcessLoopDiagram({
  steps,
  loopBetween,
}: {
  steps: Bilingual[];
  loopBetween: [number, number];
}) {
  const { t } = useLanguage();
  const [loopStart, loopEnd] = loopBetween;

  const outerCircle =
    "relative z-10 -ml-2 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-surface-primary text-center text-xs font-semibold text-content-secondary first:ml-0";
  const innerFirstCircle =
    "relative z-10 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-surface-primary text-center text-xs font-semibold text-content-secondary";
  const innerSecondCircle = `${innerFirstCircle} -ml-2`;

  return (
    <div className="flex flex-wrap items-center justify-center py-14">
      {steps.map((step, index) => {
        if (index === loopEnd) return null;
        if (index === loopStart) {
          return (
            <div key={`loop-${index}`} className="relative -ml-2 flex first:ml-0">
              <svg
                className="pointer-events-none absolute top-1/2 left-0 h-[155%] w-full -translate-y-1/2 overflow-visible"
                viewBox="-10 -10 196 160"
                preserveAspectRatio="none"
              >
                <path
                  d="M70,0 L106,0 A70,70 0 0,1 106,140 L70,140 A70,70 0 0,1 70,0"
                  fill="none"
                  stroke="#adada7"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <polygon points="96,-8 96,8 80,0" fill="#8f8f89" />
                <polygon points="80,132 80,148 96,140" fill="#8f8f89" />
              </svg>
              <div className={innerFirstCircle}>{t(step)}</div>
              <div className={innerSecondCircle}>{t(steps[loopEnd])}</div>
            </div>
          );
        }
        return (
          <div key={index} className={outerCircle}>
            {t(step)}
          </div>
        );
      })}
    </div>
  );
}
