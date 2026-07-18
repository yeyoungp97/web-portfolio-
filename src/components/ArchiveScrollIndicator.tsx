"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

const DOT_SIZE = 6;
const PILL_WIDTH = 22;
const PILL_HEIGHT = 80;
const MARKER_SIZE = 8;
const MARKER_INSET = 6;

export default function ArchiveScrollIndicator({
  entryCount,
  activeIndex,
  scrollYProgress,
}: {
  entryCount: number;
  activeIndex: number;
  scrollYProgress: MotionValue<number>;
}) {
  const markerTop = useTransform(scrollYProgress, (progress) => {
    const scaled = progress * entryCount;
    const flooredIndex = Math.min(entryCount - 1, Math.floor(scaled));
    const segmentProgress = Math.min(1, scaled - flooredIndex);
    const travel = PILL_HEIGHT - MARKER_INSET * 2 - MARKER_SIZE;
    return MARKER_INSET + segmentProgress * travel;
  });

  return (
    <div
      aria-hidden="true"
      className="absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col items-center gap-2.5 min-[460px]:flex md:right-10"
    >
      {Array.from({ length: entryCount }, (_, index) => {
        const isActive = index === activeIndex;

        if (!isActive) {
          return (
            <div
              key={index}
              style={{ width: DOT_SIZE, height: DOT_SIZE }}
              className="rounded-full bg-white/35"
            />
          );
        }

        return (
          <div
            key={index}
            style={{ width: PILL_WIDTH, height: PILL_HEIGHT }}
            className="relative rounded-full border border-white/60"
          >
            <motion.div
              style={{ width: MARKER_SIZE, height: MARKER_SIZE, top: markerTop }}
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white"
            />
          </div>
        );
      })}
    </div>
  );
}
