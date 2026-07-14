"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ARCHIVE_TIMELINE } from "@/lib/content";
import { ARCHIVE_ENTRIES } from "@/lib/archive";

export default function FeatureTimeline() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const scrollDirectionRef = useRef<"down" | "up">("down");
  const lastScrollYRef = useRef(0);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollDirectionRef.current = currentY > lastScrollYRef.current ? "down" : "up";
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const root = scrollAreaRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          const index = itemRefs.current.findIndex((el) => el === mostVisible.target);
          if (index !== -1) setActiveIndex(index);
        }
      },
      { root, threshold: 0.5, rootMargin: "-35% 0px -35% 0px" },
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    const list = scrollAreaRef.current;
    if (!sentinel || !list) return;

    let wasIntersecting = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === wasIntersecting) return;

        if (!entry.isIntersecting && scrollDirectionRef.current === "down") {
          list.scrollTop = 0;
        } else if (entry.isIntersecting && scrollDirectionRef.current === "up") {
          list.scrollTop = list.scrollHeight - list.clientHeight;
        }
        wasIntersecting = entry.isIntersecting;
      },
      { threshold: 0, rootMargin: "-80px 0px 0px 0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const activeEntry = ARCHIVE_ENTRIES[activeIndex];

  return (
    <section id="archive" className="bg-brand-primary text-content-invert-primary">
      <div className="mx-auto max-w-(--container-page) px-6 md:px-20">
        <div ref={sentinelRef} aria-hidden />
        <div className="py-24 md:sticky md:top-20 md:py-36">
          <p className="text-body font-semibold opacity-70">{t(ARCHIVE_TIMELINE.eyebrow)}</p>
          <h2 className="mt-6 max-w-xl text-h2 font-semibold font-sans text-balance">
            {t(ARCHIVE_TIMELINE.heading)}
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-[1fr_360px] md:items-center md:gap-16">
            <div
              ref={scrollAreaRef}
              className="md:h-[560px] md:overflow-y-auto md:pr-4 [&::-webkit-scrollbar]:hidden"
            >
              <ol className="relative border-l border-white/20 pl-10">
                {ARCHIVE_ENTRIES.map((entry, index) => (
                  <li
                    key={entry.slug}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="relative pb-14 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className={`absolute top-1 -left-10 flex size-3 -translate-x-1/2 items-center justify-center rounded-full transition-colors duration-300 ${
                        index === activeIndex ? "bg-white" : "bg-white/30"
                      }`}
                    />
                    <Link href={`/archive/${entry.slug}`} className="group block">
                      <p className="text-body font-semibold opacity-60">{entry.year}</p>
                      <h3 className="mt-3 flex items-center gap-1.5 text-h3 font-semibold font-sans text-balance">
                        {t(entry.title)}
                        <ArrowUpRight
                          size={16}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </h3>
                      <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                        {t(entry.description)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            <div className="hidden md:block">
              <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-card border border-white/20">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeEntry.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-body font-semibold opacity-60"
                  >
                    {activeEntry.year} — {t(ARCHIVE_TIMELINE.visualPlaceholder)}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="h-24 md:h-36" aria-hidden />
      </div>
    </section>
  );
}
