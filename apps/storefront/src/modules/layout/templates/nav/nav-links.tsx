"use client"

import { usePathname } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Home01Icon,
  Store01Icon,
  UserIcon,
  FavouriteIcon,
} from "@hugeicons/core-free-icons"
import { motion } from "framer-motion"
import { useState, useRef, useEffect } from "react"

export default function NavLinks() {
  const pathname = usePathname()
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredRect, setHoveredRect] = useState<{
    left: number
    top: number
    width: number
    height: number
  } | null>(null)
  const [isHovered, setIsHovered] = useState(false)
  const clearTimerRef = useRef<NodeJS.Timeout | null>(null)

  const links = [
    {
      name: "Home",
      href: "/",
      icon: Home01Icon,
    },
    {
      name: "Store",
      href: "/store",
      icon: Store01Icon,
    },
    {
      name: "Account",
      href: "/account",
      icon: UserIcon,
    },
    {
      name: "Wishlist",
      href: "/account/wishlist",
      icon: FavouriteIcon,
    },
  ]

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current)
      clearTimerRef.current = null
    }
    const el = e.currentTarget
    const container = containerRef.current
    if (container) {
      const containerRect = container.getBoundingClientRect()
      const elRect = el.getBoundingClientRect()
      setHoveredRect({
        left: elRect.left - containerRect.left,
        top: elRect.top - containerRect.top,
        width: elRect.width,
        height: elRect.height,
      })
    } else {
      setHoveredRect({
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      })
    }
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    clearTimerRef.current = setTimeout(() => {
      setHoveredRect(null)
    }, 250)
  }

  useEffect(() => {
    const handleResize = () => setHoveredRect(null)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative flex items-center gap-1 md:gap-3"
      onMouseLeave={handleMouseLeave}
    >
      {/* Translucent floating background centered vertically on buttons, gliding with delayed inertia */}
      {hoveredRect && (
        <motion.div
          className="absolute top-0 left-0 rounded-sm bg-bone-white/10 border border-bone-white/15 backdrop-blur-[2px] pointer-events-none z-0"
          initial={{
            x: hoveredRect.left,
            y: hoveredRect.top,
            width: hoveredRect.width,
            height: hoveredRect.height,
            opacity: 0,
          }}
          animate={{
            x: hoveredRect.left,
            y: hoveredRect.top,
            width: hoveredRect.width,
            height: hoveredRect.height,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{
            x: {
              type: "spring",
              stiffness: 280,
              damping: 26,
              mass: 0.85,
              delay: 0.05,
            },
            width: {
              type: "spring",
              stiffness: 280,
              damping: 26,
              mass: 0.85,
              delay: 0.05,
            },
            opacity: {
              duration: 0.18,
              ease: "easeOut",
            },
          }}
        />
      )}

      {links.map((link) => {
        const pathSegments = pathname?.split("/") || []
        const pathWithoutCountry = "/" + pathSegments.slice(2).join("/")
        const normalizedPath =
          pathWithoutCountry === "/"
            ? "/"
            : pathWithoutCountry.replace(/\/$/, "")

        const isActive =
          normalizedPath === link.href ||
          (link.href !== "/" && normalizedPath.startsWith(link.href))

        return (
          <LocalizedClientLink
            key={link.name}
            href={link.href}
            onMouseEnter={handleMouseEnter}
            className={`relative z-10 flex items-center gap-2 px-3 py-1.5 st text-xs md:text-sm uppercase tracking-wider transition-colors rounded-sm ${
              isActive
                ? "text-white font-medium"
                : "text-bone-white/70 hover:text-white font-normal"
            }`}
          >
            <motion.div
              key={isActive ? `active-${link.name}-${normalizedPath}` : `inactive-${link.name}`}
              animate={
                isActive
                  ? { scale: [1, 1.3, 0.95, 1.05, 1], rotate: [0, -8, 6, -3, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex items-center justify-center shrink-0"
            >
              <HugeiconsIcon icon={link.icon} size={16} />
            </motion.div>
            <span>{link.name}</span>
          </LocalizedClientLink>
        )
      })}
    </div>
  )
}
