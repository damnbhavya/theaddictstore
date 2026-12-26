"use client"

import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

const chapters = [
  {
    number: "01",
    title: "THE CYCLE",
    image: "/images/chapter_cycle.jpg",
    href: "/store",
  },
  {
    number: "02",
    title: "ALL IN",
    image: "/images/chapter_allin.jpg",
    href: "/store",
  },
  {
    number: "03",
    title: "LOVR",
    image: "/images/chapter_lovr.jpg",
    href: "/store",
  },
  {
    number: "04",
    title: "THE ADDICTION",
    image: "/images/chapter_addiction.jpg",
    href: "/store",
  },
]

export default function TheChapters() {
  return (
    <section className="relative w-full bg-ink-black text-bone-white border-t border-bone-white/10 py-16 sm:py-20 md:py-24">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20">
        {/* Header Row - Heading alone, subheading removed */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-bone-white/10">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-bone-white leading-tight uppercase tracking-tight">
              THE
              <br />
              CHAPTERS
            </h2>
          </div>

          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-normal tracking-[0.2em] text-bone-white/80 hover:text-bone-white uppercase transition-colors group w-fit"
          >
            <span>EXPLORE ALL</span>
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </LocalizedClientLink>
        </div>

        {/* 4 Cards Grid - Text & arrow placed inside the photo itself */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-10 md:mt-12">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <LocalizedClientLink
                href={chapter.href}
                className="group block relative w-full aspect-[4/3] overflow-hidden bg-ink-black border border-bone-white/10 group-hover:border-bone-white/40 transition-colors duration-300 cursor-pointer"
              >
                {/* Background Image */}
                <Image
                  src={chapter.image}
                  alt={chapter.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark Gradient Overlay inside photo */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-black/95 via-ink-black/40 to-transparent z-10" />

                {/* Top Number Badge inside photo */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-xs font-mono font-light text-bone-white/60 tracking-widest px-2 py-0.5 bg-ink-black/70 border border-bone-white/10">
                    {chapter.number}
                  </span>
                </div>

                {/* Bottom Bar inside photo: Title & Arrow */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex items-center justify-between gap-3">
                  <h3 className="text-base sm:text-lg md:text-xl font-light text-bone-white uppercase tracking-wide truncate">
                    {chapter.title}
                  </h3>
                  <div className="text-bone-white shrink-0 flex items-center">
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={20}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </div>
                </div>
              </LocalizedClientLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
