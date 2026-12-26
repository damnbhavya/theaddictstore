"use client"

import { useState, useRef, useEffect } from "react"
import { clx } from "@medusajs/ui"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon } from "@hugeicons/core-free-icons"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: SortOptions) => void
  "data-testid"?: string
}

const sortOptions = [
  { value: "created_at", label: "LATEST ARRIVALS" },
  { value: "price_asc", label: "PRICE: LOW TO HIGH" },
  { value: "price_desc", label: "PRICE: HIGH TO LOW" },
]

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
}: SortProductsProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleChange = (value: SortOptions) => {
    setQueryParams("sortBy", value)
    setIsOpen(false)
  }

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const currentOption =
    sortOptions.find((o) => o.value === sortBy) || sortOptions[0]

  return (
    <div
      ref={dropdownRef}
      className="relative inline-block text-left z-40 w-full sm:w-auto"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex w-full sm:w-auto justify-between items-center gap-x-3 rounded-none bg-ink-black px-4 py-2.5 text-xs font-normal !text-white text-white border border-bone-white/20 hover:border-bone-white focus:outline-none transition-colors duration-200 uppercase tracking-wider cursor-pointer"
        style={{ color: "#FFFFFF" }}
        data-testid={dataTestId}
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
            SORT /
          </span>
          <span className="text-xs font-normal text-white uppercase tracking-wider whitespace-nowrap">
            {currentOption.label}
          </span>
        </div>
        <HugeiconsIcon
          icon={ArrowDown02Icon}
          size={14}
          className={clx(
            "text-bone-white/70 transition-transform duration-200 shrink-0",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-full sm:w-56 origin-top-right divide-y divide-bone-white/10 rounded-none bg-ink-black shadow-2xl border border-bone-white/20 focus:outline-none overflow-hidden z-50">
          <div className="py-1">
            {sortOptions.map((option) => {
              const isSelected = option.value === sortBy
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange(option.value as SortOptions)}
                  className={clx(
                    "group flex w-full items-center justify-between px-4 py-2.5 text-xs font-normal uppercase tracking-wider transition-colors duration-150 text-left cursor-pointer",
                    isSelected
                      ? "bg-bone-white !text-ink-black text-ink-black font-medium"
                      : "text-bone-white/70 hover:bg-bone-white/10 hover:text-white"
                  )}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <span className="text-[9px] font-mono tracking-widest ml-2 opacity-80">
                      [ACTIVE]
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default SortProducts
