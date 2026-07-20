"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { HISTORY_TIMELINE } from "@/lib/content";
import { HISTORY_ENTRIES } from "@/lib/history";
import ArchiveScrollIndicator from "@/components/ArchiveScrollIndicator";

export default function FeatureTimeline() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isStuck, setIsStuck] = useState(false);
  const previousIndexRef = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      setIsStuck(sectionRef.current.getBoundingClientRect().top <= 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.min(
      HISTORY_ENTRIES.length - 1,
      Math.floor(progress * HISTORY_ENTRIES.length),
    );
    if (index !== previousIndexRef.current) {
      setDirection(index > previousIndexRef.current ? 1 : -1);
      previousIndexRef.current = index;
      setActiveIndex(index);
    }
  });

  const activeEntry = HISTORY_ENTRIES[activeIndex];

  const entryVariants = {
    enter: (dir: number) => ({ opacity: 0, y: dir > 0 ? 80 : -80, scale: 0.96 }),
    center: { opacity: 1, y: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, y: dir > 0 ? -80 : 80, scale: 0.98 }),
  };

  return (
    <section
      ref={sectionRef}
      id="history"
      className="bg-brand-primary text-content-invert-primary"
      style={{ height: `${HISTORY_ENTRIES.length * 100}vh` }}
    >
      <div className="sticky top-20 h-[calc(100vh-80px)] overflow-hidden">
        <ArchiveScrollIndicator
          entryCount={HISTORY_ENTRIES.length}
          activeIndex={activeIndex}
          scrollYProgress={scrollYProgress}
        />
        <div
          className={`mx-auto flex h-full max-w-(--container-page) flex-col px-6 pb-[clamp(20px,calc(-29.57px_+_16.52vh),96px)] md:pl-20 md:pr-[112px] md:pb-[clamp(20px,calc(-60.9px_+_26.96vh),144px)] ${
            isStuck
              ? "pt-[clamp(20px,calc(12.17px_+_2.61vh),32px)] md:pt-[clamp(20px,calc(12.17px_+_2.61vh),32px)]"
              : "pt-[clamp(20px,calc(-8.7px_+_9.57vh),64px)] md:pt-[clamp(20px,calc(-8.7px_+_9.57vh),64px)]"
          }`}
        >
          <p className="text-body font-semibold opacity-70">{t(HISTORY_TIMELINE.eyebrow)}</p>
          <h2 className="mt-3 max-w-xl text-h2 font-semibold font-sans text-balance">
            {t(HISTORY_TIMELINE.heading)}
          </h2>

          <div className="relative mt-12 min-h-0 flex-1">
            <AnimatePresence custom={direction}>
              <motion.div
                key={activeEntry.slug}
                custom={direction}
                variants={entryVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 grid items-start gap-12 md:grid-cols-[auto_1fr] md:items-center md:gap-16"
              >
                <div className="mx-auto flex aspect-[5/6] w-[clamp(260px,calc(251px_+_11.7vw),345px)] items-center justify-center overflow-hidden rounded-card border border-white/20 md:mx-0 md:aspect-[3/4] md:h-[clamp(333px,calc(50.43px_+_56.52vh),480px)] md:w-auto">
                  <span className="text-body font-semibold opacity-60">
                    {activeEntry.year} — {t(HISTORY_TIMELINE.visualPlaceholder)}
                  </span>
                </div>

                <Link
                  href={`/history/${activeEntry.slug}`}
                  className="group mx-auto block w-[clamp(260px,calc(251px_+_11.7vw),345px)] md:mx-0 md:w-auto md:max-w-none"
                >
                  <p className="text-body font-semibold opacity-60">{activeEntry.year}</p>
                  <h3 className="mt-3 flex items-center gap-1.5 text-h3 font-semibold font-sans text-balance">
                    {t(activeEntry.title)}
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-2 max-w-md text-body font-regular font-sans opacity-80">
                    {t(activeEntry.description)}
                  </p>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
