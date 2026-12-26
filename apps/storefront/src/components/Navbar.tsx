"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center sm:justify-between px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-4 black-glass"
    >
      {/* Brand Title */}
      <div className="flex items-center gap-2">
        <span className="text-base sm:text-lg md:text-xl font-extralight tracking-widest text-bone-white uppercase select-none font-[family-name:var(--font-outfit)]">
          THE ADDICT STORE
        </span>
      </div>

      {/* Right Side Items */}
      <div className="hidden sm:flex items-center gap-3 md:gap-4">
        <motion.button
          onClick={() => {
            const input = document.getElementById("email-input");
            if (input) {
              input.scrollIntoView({ behavior: "smooth", block: "center" });
              input.focus({ preventScroll: true });
            }
          }}
          className="launching-btn flex items-center justify-center px-4 py-2 rounded-none bg-bone-white text-ink-black font-normal text-xs md:text-sm cursor-pointer hover:bg-bone-white/80 transition-colors"
        >
          Launching Soon
        </motion.button>
      </div>
    </motion.nav>
  );
}
