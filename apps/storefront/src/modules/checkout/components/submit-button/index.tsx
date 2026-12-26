"use client"

import React from "react"
import { useFormStatus } from "react-dom"
import Spinner from "@modules/common/icons/spinner"

export function SubmitButton({
  children,
  variant = "primary",
  className,
  "data-testid": dataTestId,
}: {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "transparent" | "danger" | null
  className?: string
  "data-testid"?: string
}) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className={
        className ||
        "w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-pointer shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      }
      data-testid={dataTestId}
    >
      {pending && (
        <span className="animate-spin flex items-center justify-center">
          <Spinner />
        </span>
      )}
      <span>{children}</span>
    </button>
  )
}

