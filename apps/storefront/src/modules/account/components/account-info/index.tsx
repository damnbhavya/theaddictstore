"use client"

import { Disclosure } from "@headlessui/react"
import { clx } from "@medusajs/ui"
import { useEffect } from "react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { useFormStatus } from "react-dom"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, AlertCircleIcon, Edit02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"

type AccountInfoProps = {
  label: string
  currentInfo: string | React.ReactNode
  isSuccess?: boolean
  isError?: boolean
  errorMessage?: string
  clearState: () => void
  children?: React.ReactNode
  'data-testid'?: string
}

const AccountInfo = ({
  label,
  currentInfo,
  isSuccess,
  isError,
  clearState,
  errorMessage = "An error occurred, please try again",
  children,
  'data-testid': dataTestid
}: AccountInfoProps) => {
  const { state, close, toggle } = useToggleState()
  const { pending } = useFormStatus()

  const handleToggle = () => {
    clearState()
    setTimeout(() => toggle(), 100)
  }

  useEffect(() => {
    if (isSuccess) {
      close()
    }
  }, [isSuccess, close])

  return (
    <div className="text-sm w-full" data-testid={dataTestid}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col gap-y-1.5 flex-1 min-w-0">
          <span className="text-[11px] font-mono tracking-widest text-bone-white/50 uppercase">
            {label}
          </span>
          <div className="text-sm font-light text-bone-white break-words">
            {typeof currentInfo === "string" ? (
              <span data-testid="current-info">{currentInfo}</span>
            ) : (
              currentInfo
            )}
          </div>
        </div>
        <div className="shrink-0 self-start">
          <button
            onClick={handleToggle}
            type={state ? "reset" : "button"}
            data-testid="edit-button"
            data-active={state}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider border border-bone-white/20 text-bone-white/80 hover:text-bone-white hover:border-bone-white transition-all bg-transparent"
          >
            <HugeiconsIcon icon={state ? Cancel01Icon : Edit02Icon} size={14} />
            <span>{state ? "Cancel" : "Edit"}</span>
          </button>
        </div>
      </div>

      {/* Success notification */}
      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden",
            {
              "max-h-[1000px] opacity-100": isSuccess,
              "max-h-0 opacity-0": !isSuccess,
            }
          )}
          data-testid="success-message"
        >
          <div className="flex items-center gap-2 p-3 my-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className="shrink-0" />
            <span>{label} updated successfully</span>
          </div>
        </Disclosure.Panel>
      </Disclosure>

      {/* Error notification */}
      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden",
            {
              "max-h-[1000px] opacity-100": isError,
              "max-h-0 opacity-0": !isError,
            }
          )}
          data-testid="error-message"
        >
          <div className="flex items-center gap-2 p-3 my-4 bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-mono">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} className="shrink-0" />
            <span>{errorMessage}</span>
          </div>
        </Disclosure.Panel>
      </Disclosure>

      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "transition-[max-height,opacity] duration-300 ease-in-out overflow-visible",
            {
              "max-h-[1000px] opacity-100 mt-4 pt-4 border-t border-bone-white/10": state,
              "max-h-0 opacity-0 overflow-hidden": !state,
            }
          )}
        >
          <div className="flex flex-col gap-y-4">
            <div>{children}</div>
            <div className="flex items-center justify-end">
              <button
                disabled={pending}
                className="rounded-none bg-bone-white text-ink-black border border-bone-white hover:bg-ink-black hover:text-bone-white transition-all w-full sm:w-auto px-6 h-10 font-mono text-xs uppercase tracking-wider font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                data-testid="save-button"
              >
                {pending ? "Saving..." : "Save changes"}
              </button>
            </div>
          </div>
        </Disclosure.Panel>
      </Disclosure>
    </div>
  )
}

export default AccountInfo
