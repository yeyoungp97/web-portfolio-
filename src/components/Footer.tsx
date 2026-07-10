import { ArrowUpRight } from "lucide-react";

const SOCIAL_LINKS = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function Footer() {
  return (
    <>
      <section className="bg-background">
        <div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
          <div className="rounded-3xl bg-sage px-8 py-16 text-foreground md:px-16 md:py-20">
            <p className="text-label font-label uppercase opacity-70">
              05 Get in touch
            </p>
            <h2 className="mt-6 max-w-xl text-h2 font-sans">
              Let&apos;s build something clear together.
            </h2>
            <p className="mt-6 max-w-md text-body opacity-80">
              새로운 프로젝트나 협업 제안은 언제든 환영합니다.
            </p>
            <a
              href="mailto:hello@example.com"
              className="mt-10 inline-flex items-center gap-2 rounded-button bg-foreground px-6 py-3 text-body font-medium text-inverse transition-transform hover:scale-[1.02]"
            >
              Get in touch
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="relative overflow-hidden border-t border-border bg-background"
      >
        <div className="relative z-10 mx-auto max-w-(--container-page) px-6 py-10 md:px-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="inline-flex items-center gap-1.5 rounded-button border border-border px-5 py-2.5 text-label font-label uppercase text-secondary transition-colors hover:border-foreground hover:text-foreground"
                >
                  {label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <span className="text-label font-label uppercase text-secondary">
              © {new Date().getFullYear()} YeYoung Paeng · Seoul, South Korea
            </span>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none -mb-[3vw] -mt-4 select-none text-center font-sans text-[15vw] leading-none font-bold text-foreground/5"
        >
          YeYoung Paeng
        </p>
      </footer>
    </>
  );
}
