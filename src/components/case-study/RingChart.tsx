"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function RingChart({
  percent,
  value,
  label,
}: {
  percent: number;
  value: Bilingual;
  label: Bilingual;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="mx-auto flex h-26 w-26 items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(var(--color-brand-primary) 0% ${percent}%, var(--color-surface-secondary) ${percent}% 100%)`,
      }}
    >
      <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-surface-primary text-center">
        <span className="text-base font-semibold text-brand-primary">{t(value)}</span>
        <span className="mt-0.5 text-[9px] text-content-secondary">{t(label)}</span>
      </div>
    </div>
  );
}
