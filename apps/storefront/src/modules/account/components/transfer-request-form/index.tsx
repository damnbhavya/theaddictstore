"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { createTransferRequest } from "@lib/data/orders"
import { Text, Heading, IconButton } from "@medusajs/ui"
import Input from "@modules/common/components/input"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
import { useEffect, useState } from "react"

export default function TransferRequestForm() {
  const [showSuccess, setShowSuccess] = useState(false)

  const [state, formAction] = useActionState(createTransferRequest, {
    success: false,
    error: null,
    order: null,
  })

  useEffect(() => {
    if (state.success && state.order) {
      setShowSuccess(true)
    }
  }, [state.success, state.order])

  return (
    <div className="flex flex-col gap-y-4 w-full">
      <div className="grid sm:grid-cols-2 items-center gap-x-8 gap-y-4 w-full">
        <div className="flex flex-col gap-y-1">
          <Heading level="h3" className="text-base sm:text-lg font-light text-bone-white uppercase tracking-wider">
            Order transfers
          </Heading>
          <Text className="text-xs sm:text-sm text-bone-white/60 font-light">
            Didn&apos;t see an order placed as a guest?
            <br /> Enter the order ID to link it to your account.
          </Text>
        </div>
        <form
          action={formAction}
          className="flex flex-col gap-y-1 sm:items-end w-full"
        >
          <div className="flex flex-col gap-y-3 w-full">
            <Input className="w-full" name="order_id" label="Order ID" required />
            <TransferButton />
          </div>
        </form>
      </div>
      {!state.success && state.error && (
        <Text className="text-xs font-mono text-red-400 text-right">
          {state.error}
        </Text>
      )}
      {showSuccess && (
        <div className="flex justify-between p-4 bg-ink-black border border-bone-white/20 w-full items-center rounded-none mt-4">
          <div className="flex gap-x-3 items-center">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} className="text-emerald-400 shrink-0" />
            <div className="flex flex-col gap-y-0.5">
              <Text className="text-sm font-normal text-bone-white">
                Transfer for order {state.order?.id} requested
              </Text>
              <Text className="text-xs text-bone-white/60 font-mono">
                Verification email sent to {state.order?.email}
              </Text>
            </div>
          </div>
          <IconButton
            variant="transparent"
            className="h-fit text-bone-white/40 hover:text-bone-white"
            onClick={() => setShowSuccess(false)}
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} />
          </IconButton>
        </div>
      )}
    </div>
  )
}

function TransferButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-none bg-bone-white text-ink-black border border-bone-white hover:bg-ink-black hover:text-bone-white transition-all font-mono text-xs uppercase tracking-wider h-10 px-5 w-fit whitespace-nowrap self-end disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? "Requesting..." : "Request transfer"}
    </button>
  )
}
