"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

export default function HomeHero() {
  return (
    <section className="relative w-full min-h-[100svh] md:min-h-screen flex flex-col justify-end md:justify-between overflow-hidden bg-ink-black text-bone-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Portrait (9:16) */}
        <div className="block md:hidden absolute inset-0">
          <Image
            src="/images/hero_mobile.jpg"
            alt="The Addict Store - Cinematic Hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </div>
        {/* Desktop Landscape (16:9) */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="The Addict Store - Cinematic Hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </div>
        {/* Dark Vignette & Gradient Overlays (Clear upper area for model, smooth dark gradient supporting elevated text) */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink-black via-ink-black/85 md:via-ink-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-black/40 via-transparent to-ink-black/90 z-10" />
      </div>

      {/* Spacer for top nav balance on desktop */}
      <div className="hidden md:block h-24 relative z-20" />

      {/* Main Content Area: Shifted up towards the model with balanced spacing on all sides */}
      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-7 sm:px-10 md:px-16 lg:px-20 mt-auto md:my-auto pt-8 pb-4 md:py-12 mb-8 sm:mb-12 md:mb-0">
        <div className="max-w-3xl pr-2 sm:pr-0">
          {/* Top Kicker */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[10px] sm:text-xs md:text-sm font-light tracking-[0.25em] text-bone-white/70 uppercase mb-3 sm:mb-4 md:mb-6"
          >
            DENIM FOR THE ONES WHO CAN&apos;T LET GO.
          </motion.p>

          {/* Main Headline - Are you addicted yet? */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[2rem] sm:text-5xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-light text-bone-white uppercase leading-[1.08] md:leading-[0.98] tracking-tight"
          >
            Are you addicted yet?
          </motion.h1>

          {/* Subtitle / Specs */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-[10px] sm:text-xs md:text-sm font-light tracking-[0.2em] text-bone-white/70 uppercase mt-3.5 sm:mt-5 md:mt-8 mb-6 sm:mb-7 md:mb-10"
          >
            PREMIUM BAGGY DENIM &nbsp;/&nbsp; STREETWEAR ESSENTIALS
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <LocalizedClientLink
              href="/store"
              className="inline-flex items-center gap-3.5 px-7 py-3.5 md:px-8 md:py-3.5 border border-bone-white text-bone-white text-xs md:text-sm font-normal tracking-[0.2em] uppercase hover:bg-bone-white hover:text-ink-black transition-all duration-300 w-fit group"
            >
              <span>SHOP NOW</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </LocalizedClientLink>
          </motion.div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-7 sm:px-10 md:px-16 lg:px-20 pb-7 sm:pb-8 pt-3 flex items-center justify-between text-[11px] sm:text-xs font-light text-bone-white/60 tracking-widest">
        <div className="flex items-center gap-2">
          <span>SCROLL</span>
          <span className="animate-pulse">|</span>
        </div>
        <div>
          <span>01 / 04 //</span>
        </div>
      </div>
    </section>
  )
}
