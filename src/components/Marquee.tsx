"use client";

import { motion } from "framer-motion";

const items = [
  "NEW DROP INCOMING",
  "THE ADDICT",
  "STAY LOCKED IN",
  "BOLD x EDGY x REAL",
  "DENIM-LED",
  "GEN-Z CODED",
  "REFUSE TO BLEND IN",
  "WEAR YOUR OBSESSION",
  "BUILT DIFFERENT",
  "FIRST DROP LOADING",
  "NO BORING LABELS",
  "INDIAN STREETWEAR",
  "ADDICTED YET?",
];

export default function Marquee() {
  const separator = (
    <span
      className="mx-5 md:mx-6 w-1 h-1 rounded-full bg-ink-black"
      aria-hidden="true"
    />
  );

  const content = items.map((item, i) => (
    <span key={i} className="flex items-center shrink-0">
      <span className="font-[family-name:var(--font-oswald)] font-medium text-xs md:text-sm uppercase tracking-[0.1em] text-ink-black whitespace-nowrap">
        {item}
      </span>
      {separator}
    </span>
  ));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="relative w-full my-4"
      aria-label="Announcement ticker"
    >
      {/* Marquee strip */}
      <div className="w-full transition-all py-[5px] bg-bone-white">
        <div className="w-full overflow-hidden py-1.5 sm:py-2 relative z-10">
          <div className="flex animate-marquee w-max">
            <div className="flex">{content}</div>
            <div className="flex" aria-hidden="true">
              {content}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
