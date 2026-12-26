"use client"

import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

export default function WhyAddiction() {
  return (
    <section className="relative w-full bg-ink-black text-bone-white border-t border-bone-white/10 overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        {/* Mobile Portrait (9:16) */}
        <div className="block md:hidden absolute inset-0">
          <Image
            src="/images/why_addiction_mobile.jpg"
            alt="Why The Addiction - Mobile Portrait"
            fill
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </div>
        {/* Desktop Landscape (16:9) */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/why_addiction_bg.jpg"
            alt="Why The Addiction - Landscape"
            fill
            sizes="100vw"
            className="object-cover object-center select-none"
          />
        </div>
        {/* Dark Overlays for high readability & mood */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink-black via-ink-black/85 lg:via-ink-black/70 to-ink-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-black/60 via-transparent to-ink-black/50 z-10" />
      </div>

      <div className="relative z-20 max-w-[1920px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 py-20 sm:py-24 md:py-32">
        {/* Narrative Block (Right card removed) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight leading-tight">
            WHY THE ADDICTION?
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-bone-white/80 font-light mt-3 sm:mt-4 mb-6 sm:mb-8 tracking-wide">
            Because some things don&apos;t need an explanation.
          </p>

          {/* Stanzas */}
          <div className="space-y-2 text-xs sm:text-sm text-bone-white/70 font-light tracking-wider leading-relaxed">
            <p>The song you keep replaying.</p>
            <p>The road you keep taking.</p>
            <p>The person you can&apos;t stop thinking about.</p>
            <p>The pair you keep wearing.</p>
          </div>

          {/* Italic statement */}
          <p className="italic text-sm sm:text-base text-bone-white/90 font-light mt-6 sm:mt-8 mb-8 sm:mb-10 tracking-wide">
            Addiction isn&apos;t always a bad thing.
          </p>

          {/* CTA Button */}
          <div>
            <LocalizedClientLink
              href="/store"
              className="inline-flex items-center gap-4 px-8 py-3.5 border border-bone-white text-bone-white text-xs md:text-sm font-normal tracking-[0.2em] uppercase hover:bg-bone-white hover:text-ink-black transition-all duration-300 w-fit group"
            >
              <span>OUR STORY</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </LocalizedClientLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
