"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { NAV_LINKS } from "@/lib/content";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { locale, toggleLocale, t } = useLanguage();

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 8) {
        setIsScrolled(false);
      } else if (currentY < lastY) {
        setIsScrolled(false); // 위로 스크롤: 즉시 원래 크기로 복귀
      } else if (currentY > lastY) {
        setIsScrolled(true); // 아래로 스크롤: 축소
      }
      lastY = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        isScrolled
          ? "duration-150 bg-surface-primary/40 backdrop-blur-lg"
          : "duration-300 bg-surface-primary/80 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] md:px-20 ${
          isScrolled ? "duration-150 py-3" : "duration-300 py-6"
        }`}
      >
        <Link
          href="/"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all ${
            isScrolled ? "duration-150 gap-0" : "duration-300 gap-2"
          }`}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-content-primary text-[11px] font-semibold tracking-tight text-content-invert-primary">
            YP
          </span>
          <span
            className={`overflow-hidden whitespace-nowrap transition-all ${
              isScrolled
                ? "duration-150 max-w-0 opacity-0"
                : "duration-300 max-w-[220px] opacity-100"
            }`}
          >
            YeYoung Paeng
          </span>
        </Link>

        <nav
          className={`hidden items-center transition-all md:flex ${
            isScrolled ? "duration-150 gap-1.5" : "duration-300 gap-3"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex items-center justify-center rounded-full border border-border bg-surface-primary/60 font-semibold text-content-primary transition-all hover:bg-surface-secondary ${
                isScrolled ? "duration-150 h-7 px-3 text-xs" : "duration-300 h-9 px-4 text-nav"
              }`}
            >
              {t(link.label)}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className={`font-semibold text-content-secondary transition-all hover:text-content-primary ${
              isScrolled ? "duration-150 px-1.5 text-xs" : "duration-300 px-2 text-nav"
            }`}
          >
            {locale === "ko" ? "한글" : "Eng"}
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
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-3 text-nav font-semibold text-content-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              {t(link.label)}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              toggleLocale();
              setIsMenuOpen(false);
            }}
            className="rounded-lg px-2 py-3 text-left text-nav font-semibold text-content-secondary"
          >
            {locale === "ko" ? "한글" : "Eng"}
          </button>
        </nav>
      )}
    </header>
  );
}
