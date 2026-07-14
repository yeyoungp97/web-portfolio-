"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/lib/i18n";
import { TESTIMONIALS, TESTIMONIAL_ITEMS } from "@/lib/content";

const SET_COUNT = 3;
const MIDDLE_SET = 1;
const ITEM_COUNT = TESTIMONIAL_ITEMS.length;

export default function Testimonials() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const firstCardOfSet = (setIndex: number) => cardRefs.current[setIndex * ITEM_COUNT];

    firstCardOfSet(MIDDLE_SET)?.scrollIntoView({
      inline: "start",
      block: "nearest",
      behavior: "instant",
    });

    const handleScroll = () => {
      const middleStart = firstCardOfSet(MIDDLE_SET)?.offsetLeft;
      const nextStart = firstCardOfSet(MIDDLE_SET + 1)?.offsetLeft;
      if (middleStart === undefined || nextStart === undefined) return;

      const step = nextStart - middleStart;
      if (step <= 0) return;

      if (track.scrollLeft < middleStart - step / 2) {
        track.scrollLeft += step;
      } else if (track.scrollLeft > nextStart - step / 2) {
        track.scrollLeft -= step;
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="bg-surface-primary">
      <div className="mx-auto max-w-(--container-page) py-16 md:py-24">
        <p className="px-6 text-body font-semibold text-content-secondary md:px-20">
          {t(TESTIMONIALS.eyebrow)}
        </p>

        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-pl-6 pb-4 md:scroll-pl-20 [&::-webkit-scrollbar]:hidden"
        >
          {Array.from({ length: SET_COUNT }).map((_, setIndex) =>
            TESTIMONIAL_ITEMS.map((item, itemIndex) => (
              <div
                key={`${setIndex}-${itemIndex}`}
                ref={(el) => {
                  cardRefs.current[setIndex * ITEM_COUNT + itemIndex] = el;
                }}
                className="flex w-80 shrink-0 snap-start flex-col justify-between rounded-card bg-surface-secondary/50 p-8 md:w-96"
              >
                <p className="text-h3 font-semibold font-sans leading-relaxed text-content-primary text-balance">
                  {t(item.quote)}
                </p>
                <p className="mt-8 text-xs font-semibold text-content-secondary">
                  {t(item.attribution)}
                </p>
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
