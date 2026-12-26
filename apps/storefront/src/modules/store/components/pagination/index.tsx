"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

export function Pagination({
  page,
  totalPages,
  "data-testid": dataTestid,
}: {
  page: number
  totalPages: number
  "data-testid"?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return
    const params = new URLSearchParams(searchParams)
    params.set("page", newPage.toString())
    router.push(`${pathname}?${params.toString()}`)
  }

  const arrayRange = (start: number, stop: number) =>
    Array.from({ length: stop - start + 1 }, (_, index) => start + index)

  const renderPageButton = (p: number, isCurrent: boolean) => (
    <button
      key={p}
      onClick={() => handlePageChange(p)}
      disabled={isCurrent}
      className={`w-10 h-10 border text-xs sm:text-sm font-normal flex items-center justify-center transition-colors uppercase ${
        isCurrent
          ? "border-bone-white bg-bone-white text-ink-black cursor-default"
          : "border-bone-white/20 text-bone-white/70 hover:border-bone-white hover:text-bone-white bg-ink-black"
      }`}
    >
      {p}
    </button>
  )

  const renderEllipsis = (key: string) => (
    <span
      key={key}
      className="w-10 h-10 flex items-center justify-center text-xs text-bone-white/40 font-mono select-none"
    >
      ...
    </span>
  )

  const renderButtons = () => {
    const buttons = []
    if (totalPages <= 7) {
      buttons.push(
        ...arrayRange(1, totalPages).map((p) => renderPageButton(p, p === page))
      )
    } else {
      if (page <= 4) {
        buttons.push(
          ...arrayRange(1, 5).map((p) => renderPageButton(p, p === page))
        )
        buttons.push(renderEllipsis("ellipsis1"))
        buttons.push(renderPageButton(totalPages, totalPages === page))
      } else if (page >= totalPages - 3) {
        buttons.push(renderPageButton(1, 1 === page))
        buttons.push(renderEllipsis("ellipsis2"))
        buttons.push(
          ...arrayRange(totalPages - 4, totalPages).map((p) =>
            renderPageButton(p, p === page)
          )
        )
      } else {
        buttons.push(renderPageButton(1, 1 === page))
        buttons.push(renderEllipsis("ellipsis3"))
        buttons.push(
          ...arrayRange(page - 1, page + 1).map((p) =>
            renderPageButton(p, p === page)
          )
        )
        buttons.push(renderEllipsis("ellipsis4"))
        buttons.push(renderPageButton(totalPages, totalPages === page))
      }
    }
    return buttons
  }

  return (
    <nav
      className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full mt-16 pt-10 border-t border-bone-white/10"
      aria-label="Pagination"
      data-testid={dataTestid}
    >
      {/* Prev button */}
      <button
        onClick={() => handlePageChange(page - 1)}
        disabled={page <= 1}
        className="inline-flex items-center gap-2 px-4 h-10 border border-bone-white/20 text-xs sm:text-sm font-normal text-bone-white uppercase tracking-wider hover:border-bone-white hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:pointer-events-none bg-ink-black"
        aria-label="Previous page"
      >
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} />
        <span>PREV</span>
      </button>

      {/* Number Buttons */}
      <div className="flex items-center gap-2">
        {renderButtons()}
      </div>

      {/* Next button */}
      <button
        onClick={() => handlePageChange(page + 1)}
        disabled={page >= totalPages}
        className="inline-flex items-center gap-2 px-4 h-10 border border-bone-white/20 text-xs sm:text-sm font-normal text-bone-white uppercase tracking-wider hover:border-bone-white hover:bg-bone-white hover:text-ink-black transition-colors disabled:opacity-30 disabled:pointer-events-none bg-ink-black"
        aria-label="Next page"
      >
        <span>NEXT</span>
        <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
      </button>
    </nav>
  )
}
