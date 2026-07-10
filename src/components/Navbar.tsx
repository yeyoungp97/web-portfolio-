"use client";

import { useState } from "react";
import { Gem, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { NAV_LINKS } from "@/lib/content";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-surface-primary/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-(--container-page) items-center justify-between px-6 py-6 md:px-20">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-content-primary"
        >
          <Gem size={20} />
          YeYoung Paeng
        </a>

        <nav className="hidden items-center gap-3 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-surface-primary px-4 text-body font-semibold text-content-primary transition-colors hover:bg-surface-secondary"
            >
              {t(link.label)}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="px-2 text-body font-semibold text-content-secondary transition-colors hover:text-content-primary"
          >
            {locale === "ko" ? "EN" : "한글"}
          </button>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="text-content-primary md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-surface-primary px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-3 text-body font-semibold text-content-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              {t(link.label)}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              toggleLocale();
              setIsMenuOpen(false);
            }}
            className="rounded-lg px-2 py-3 text-left text-body font-semibold text-content-secondary"
          >
            {locale === "ko" ? "EN" : "한글"}
          </button>
        </nav>
      )}
    </header>
  );
}
