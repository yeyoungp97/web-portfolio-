import { ArrowUpRight } from "lucide-react";

const SOCIAL_LINKS = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-accent text-inverse">
      <div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-section">
        <h2 className="max-w-xl text-h2 font-sans">
          Let&apos;s build something clear together.
        </h2>
        <p className="mt-6 max-w-md text-body opacity-80">
          새로운 프로젝트나 협업 제안은 언제든 환영합니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="inline-flex items-center gap-1.5 rounded-button border border-white/20 px-5 py-2.5 text-label font-label uppercase transition-colors hover:bg-white/10"
            >
              {label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-white/15 pt-8 text-label font-label uppercase opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Your Name</span>
          <span>Seoul, South Korea</span>
        </div>
      </div>
    </footer>
  );
}
