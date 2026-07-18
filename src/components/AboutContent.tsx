"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ABOUT_ME, METHOD_COLUMNS } from "@/lib/content";
import Testimonials from "@/components/Testimonials";

const COPY = {
  back: { en: "Back to home", ko: "홈으로 돌아가기" },
};

export default function AboutContent() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="bg-surface-primary">
        <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
          >
            <ArrowLeft size={14} />
            {t(COPY.back)}
          </Link>

          <h1 className="mt-6 text-h1 font-semibold font-sans text-content-primary text-balance">
            {t(ABOUT_ME.heading)}
          </h1>
          <p className="mt-6 max-w-md text-body font-regular font-sans text-content-secondary text-balance">
            {t(ABOUT_ME.intro)}
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-x-8 gap-y-3 border-t border-border pt-8">
            {METHOD_COLUMNS.map((column) => (
              <ul key={t(column[0])} className="space-y-3">
                {column.map((method) => (
                  <li key={t(method)} className="text-body font-regular text-content-secondary">
                    {t(method)}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <Testimonials />
    </div>
  );
}
