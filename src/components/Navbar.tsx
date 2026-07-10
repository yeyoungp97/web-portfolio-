"use client";

import { useEffect, useState } from "react";
import { Gem, Menu, X } from "lucide-react";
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
        // Scrolling up: expand back to full size immediately.
        setIsScrolled(false);
      } else if (currentY > lastY) {
        setIsScrolled(true);
      }
      lastY = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-surface-primary/40 backdrop-blur-lg"
          : "bg-surface-primary/80 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
          isScrolled ? "py-3" : "py-6"
        }`}
      >
        <a
          href="#"
          className={`flex items-center text-lg font-semibold tracking-tight text-content-primary transition-all duration-300 ${
            isScrolled ? "gap-0" : "gap-2"
          }`}
        >
          <Gem size={20} />
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
              isScrolled ? "max-w-0 opacity-0" : "max-w-[220px] opacity-100"
            }`}
          >
            YeYoung Paeng
          </span>
        </a>

        <nav
          className={`hidden items-center transition-all duration-300 md:flex ${
            isScrolled ? "gap-1.5" : "gap-3"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`inline-flex items-center justify-center rounded-full border border-border bg-surface-primary font-semibold text-content-primary transition-all duration-300 hover:bg-surface-secondary ${
                isScrolled ? "h-7 px-3 text-xs" : "h-9 px-4 text-nav"
              }`}
            >
              {t(link.label)}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className={`font-semibold text-content-secondary transition-all duration-300 hover:text-content-primary ${
              isScrolled ? "px-1.5 text-xs" : "px-2 text-nav"
            }`}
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
              className="rounded-lg px-2 py-3 text-nav font-semibold text-content-primary"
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
            className="rounded-lg px-2 py-3 text-left text-nav font-semibold text-content-secondary"
          >
            {locale === "ko" ? "EN" : "한글"}
          </button>
        </nav>
      )}
    </header>
  );
}
