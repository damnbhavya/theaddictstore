"use client"

import { RadioGroup } from "@headlessui/react"
import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { initiatePaymentSession } from "@lib/data/cart"
import { CreditCard } from "@medusajs/icons"
import ErrorMessage from "@modules/checkout/components/error-message"
import PaymentContainer, {
  StripeCardContainer,
} from "@modules/checkout/components/payment-container"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  PencilEdit02Icon,
  ArrowRight02Icon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons"

const Payment = ({
  cart,
  availablePaymentMethods,
}: {
  cart: any
  availablePaymentMethods: any[]
}) => {
  const activeSession = cart.payment_collection?.payment_sessions?.find(
    (paymentSession: any) => paymentSession.status === "pending"
  )

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cardBrand, setCardBrand] = useState<string | null>(null)
  const [cardComplete, setCardComplete] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    activeSession?.provider_id ?? ""
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "payment"

  const setPaymentMethod = async (method: string) => {
    setError(null)
    setSelectedPaymentMethod(method)
    if (isStripeLike(method)) {
      await initiatePaymentSession(cart, {
        provider_id: method,
      })
    }
  }

  const paidByGiftcard =
    cart?.gift_cards && cart?.gift_cards?.length > 0 && cart?.total === 0

  const paymentReady =
    (activeSession && cart?.shipping_methods?.length !== 0) || paidByGiftcard

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const handleEdit = () => {
    router.push(pathname + "?" + createQueryString("step", "payment"), {
      scroll: false,
    })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const shouldInputCard =
        isStripeLike(selectedPaymentMethod) && !activeSession

      const checkActiveSession =
        activeSession?.provider_id === selectedPaymentMethod

      if (!checkActiveSession) {
        await initiatePaymentSession(cart, {
          provider_id: selectedPaymentMethod,
        })
      }

      if (!shouldInputCard) {
        return router.push(
          pathname + "?" + createQueryString("step", "review"),
          {
            scroll: false,
          }
        )
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  const isCompleted = !isOpen && paymentReady

  return (
    <div className="bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 backdrop-blur-md transition-colors mb-6">
      {/* Step Header */}
      <div className="flex items-center justify-between border-b border-bone-white/10 pb-6 mb-6">
        <div className="flex items-center gap-3">
          <span
            className={`w-7 h-7 flex items-center justify-center text-xs font-mono font-bold tracking-wider ${
              isOpen
                ? "bg-bone-white text-ink-black"
                : isCompleted
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : "bg-bone-white/5 text-bone-white/40 border border-bone-white/10"
            }`}
          >
            03
          </span>
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
              PAYMENT METHOD
            </h2>
            {isCompleted && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono tracking-widest uppercase">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} />
                COMPLETED
              </span>
            )}
          </div>
        </div>

        {isCompleted && (
          <button
            onClick={handleEdit}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-bone-white/60 hover:text-white transition-colors cursor-pointer"
            data-testid="edit-payment-button"
          >
            <HugeiconsIcon icon={PencilEdit02Icon} size={14} />
            <span>EDIT</span>
          </button>
        )}
      </div>

      {/* Step Body */}
      <div>
        <div className={isOpen ? "block" : "hidden"}>
          {!paidByGiftcard && availablePaymentMethods?.length && (
            <>
              <div className="mb-4">
                <span className="text-xs font-mono tracking-widest uppercase text-bone-white/70 block mb-1">
                  SECURE TRANSACTION PORTAL
                </span>
                <span className="text-xs text-bone-white/40 font-light">
                  Transactions are encrypted end-to-end. We never store raw card numbers.
                </span>
              </div>

              <RadioGroup
                value={selectedPaymentMethod}
                onChange={(value: string) => setPaymentMethod(value)}
                className="flex flex-col"
              >
                {availablePaymentMethods.map((paymentMethod) => (
                  <div key={paymentMethod.id}>
                    {isStripeLike(paymentMethod.id) ? (
                      <StripeCardContainer
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                        paymentInfoMap={paymentInfoMap}
                        setCardBrand={setCardBrand}
                        setError={setError}
                        setCardComplete={setCardComplete}
                      />
                    ) : (
                      <PaymentContainer
                        paymentInfoMap={paymentInfoMap}
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                      />
                    )}
                  </div>
                ))}
              </RadioGroup>
            </>
          )}

          {paidByGiftcard && (
            <div className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block">
                  PAYMENT APPLIED
                </span>
                <span className="text-xs font-medium text-bone-white uppercase">
                  Gift card applied to full total
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase">
                PAID IN FULL
              </span>
            </div>
          )}

          <ErrorMessage
            error={error}
            data-testid="payment-method-error-message"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={
              (isStripeLike(selectedPaymentMethod) && !cardComplete) ||
              (!selectedPaymentMethod && !paidByGiftcard) ||
              isLoading
            }
            className="w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-pointer shadow-xl disabled:opacity-40 disabled:cursor-not-allowed group mt-6"
            data-testid="submit-payment-button"
          >
            {isLoading ? (
              <span className="animate-spin flex items-center justify-center">
                <Spinner />
              </span>
            ) : (
              <>
                <span>
                  {!activeSession && isStripeLike(selectedPaymentMethod)
                    ? "ENTER CARD DETAILS"
                    : "CONTINUE TO REVIEW"}
                </span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>

        <div className={isOpen ? "hidden" : "block"}>
          {cart && paymentReady && activeSession ? (
            <div className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HugeiconsIcon icon={CreditCardIcon} size={18} className="text-bone-white/70" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block">
                    SELECTED PAYMENT METHOD
                  </span>
                  <span
                    className="text-xs font-medium text-bone-white uppercase"
                    data-testid="payment-method-summary"
                  >
                    {paymentInfoMap[activeSession?.provider_id]?.title ||
                      activeSession?.provider_id}
                  </span>
                </div>
              </div>
              <span
                className="text-xs font-mono text-bone-white/70 uppercase"
                data-testid="payment-details-summary"
              >
                {isStripeLike(selectedPaymentMethod) && cardBrand
                  ? cardBrand
                  : "READY"}
              </span>
            </div>
          ) : paidByGiftcard ? (
            <div className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block">
                  PAYMENT
                </span>
                <span
                  className="text-xs font-medium text-bone-white uppercase"
                  data-testid="payment-method-summary"
                >
                  Gift Card (Fully Covered)
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase">
                PAID
              </span>
            </div>
          ) : (
            <div className="py-2">
              <span className="text-xs font-mono text-bone-white/40 uppercase">
                Awaiting payment method selection
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Payment
