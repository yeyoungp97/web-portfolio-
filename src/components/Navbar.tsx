"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-(--container-page) items-center justify-between px-6 py-4 md:px-20">
        <a href="#" className="text-lg font-semibold tracking-tight text-foreground">
          Your Name
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-label font-label text-secondary uppercase opacity-70 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-button bg-foreground px-5 py-2.5 text-label font-label text-inverse transition-colors hover:bg-[#333333]"
          >
            Let&apos;s talk
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="text-foreground md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-3 text-body text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 rounded-button bg-foreground px-5 py-3 text-center text-label font-label text-inverse"
            onClick={() => setIsMenuOpen(false)}
          >
            Let&apos;s talk
          </a>
        </nav>
      )}
    </header>
  );
}
