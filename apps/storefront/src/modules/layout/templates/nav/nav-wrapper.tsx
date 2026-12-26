"use client"

import { usePathname } from "next/navigation"
import { motion, useScroll, useTransform } from "framer-motion"
import { ReactNode } from "react"

export default function NavWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const pathSegments = pathname?.split("/").filter(Boolean) || []
  const isHome = pathSegments.length === 0 || (pathSegments.length === 1 && pathSegments[0].length === 2)

  const { scrollY } = useScroll()

  // Snappy, immediate background fade in / out without spring delay
  const bgOpacity = useTransform(scrollY, [0, 50], [0, 1])

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-2 sm:py-2.5 pointer-events-none"
    >
      {/* Background layer (transparent when at top of home, smoothly fades in on scroll for both desktop and mobile) */}
      <motion.div 
        className="absolute inset-0 black-glass border-b border-bone-white/10 pointer-events-auto"
        style={{ opacity: isHome ? bgOpacity : 1 }}
      />
   
   {/* Content layer */}
   <div className="relative z-10 flex w-full justify-between items-center pointer-events-auto">
    {children}
   </div>
  </motion.div>
 )
}
