"use client";

import { useLanguage } from "@/lib/i18n";
import type { Bilingual } from "@/lib/i18n";

export default function BarCompareChart({
  fromLabel,
  fromValue,
  toValue,
  fromHeight,
  toHeight,
}: {
  fromLabel: Bilingual;
  fromValue: Bilingual;
  toValue: Bilingual;
  fromHeight: number;
  toHeight: number;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center">
      <div className="flex h-20 items-end gap-2.5">
        <div className="relative w-9 rounded-t-md bg-surface-secondary" style={{ height: `${fromHeight}px` }}>
          <span className="absolute -top-5 right-0 left-0 text-center text-xs font-semibold whitespace-nowrap">
            {t(fromValue)}
          </span>
        </div>
        <div className="relative w-9 rounded-t-md bg-brand-primary" style={{ height: `${toHeight}px` }}>
          <span className="absolute -top-5 right-0 left-0 text-center text-xs font-semibold whitespace-nowrap">
            {t(toValue)}
          </span>
        </div>
      </div>
      <div className="mt-2 flex gap-2.5">
        <span className="w-9 text-center text-[9px] text-content-secondary">{t(fromLabel)}</span>
        <span className="w-9 text-center text-[9px] text-content-secondary">TO-BE</span>
      </div>
    </div>
  );
}
