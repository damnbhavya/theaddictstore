"use client"

import { Radio, RadioGroup } from "@headlessui/react"
import { setShippingMethod } from "@lib/data/cart"
import { calculatePriceForShippingOption } from "@lib/data/fulfillment"
import { convertToLocale } from "@lib/util/money"
import { CheckCircleSolid, Loader } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import { Button, clx, Heading, Text } from "@medusajs/ui"
import ErrorMessage from "@modules/checkout/components/error-message"
import Divider from "@modules/common/components/divider"
import MedusaRadio from "@modules/common/components/radio"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  PencilEdit02Icon,
  ArrowRight02Icon,
  DeliveryTruck01Icon,
} from "@hugeicons/core-free-icons"

const PICKUP_OPTION_ON = "__PICKUP_ON"
const PICKUP_OPTION_OFF = "__PICKUP_OFF"

type ShippingProps = {
 cart: HttpTypes.StoreCart
 availableShippingMethods: HttpTypes.StoreCartShippingOption[] | null
}

function formatAddress(address: HttpTypes.StoreCartAddress) {
 if (!address) {
  return ""
 }

 let ret = ""

 if (address.address_1) {
  ret += ` ${address.address_1}`
 }

 if (address.address_2) {
  ret += `, ${address.address_2}`
 }

 if (address.postal_code) {
  ret += `, ${address.postal_code} ${address.city}`
 }

 if (address.country_code) {
  ret += `, ${address.country_code.toUpperCase()}`
 }

 return ret
}

const Shipping: React.FC<ShippingProps> = ({
 cart,
 availableShippingMethods,
}) => {
 const [isLoading, setIsLoading] = useState(false)
 const [isLoadingPrices, setIsLoadingPrices] = useState(true)

 const [showPickupOptions, setShowPickupOptions] =
  useState<string>(PICKUP_OPTION_OFF)
 const [calculatedPricesMap, setCalculatedPricesMap] = useState<
  Record<string, number>
 >({})
 const [error, setError] = useState<string | null>(null)
 const [shippingMethodId, setShippingMethodId] = useState<string | null>(
  cart.shipping_methods?.at(-1)?.shipping_option_id || null
 )

 const searchParams = useSearchParams()
 const router = useRouter()
 const pathname = usePathname()

 const isOpen = searchParams.get("step") === "delivery"

 const _shippingMethods = availableShippingMethods?.filter(
  (sm) => (sm as any).service_zone?.fulfillment_set?.type !== "pickup"
 )

 const _pickupMethods = availableShippingMethods?.filter(
  (sm) => (sm as any).service_zone?.fulfillment_set?.type === "pickup"
 )

 const hasPickupOptions = !!_pickupMethods?.length

 useEffect(() => {
  setIsLoadingPrices(true)

  if (_shippingMethods?.length) {
   const promises = _shippingMethods
    .filter((sm) => sm.price_type === "calculated")
    .map((sm) => calculatePriceForShippingOption(sm.id, cart.id))

   if (promises.length) {
    Promise.allSettled(promises).then((res) => {
     const pricesMap: Record<string, number> = {}
     res
      .filter((r) => r.status === "fulfilled")
      .forEach((p) => (pricesMap[p.value?.id || ""] = p.value?.amount!))

     setCalculatedPricesMap(pricesMap)
     setIsLoadingPrices(false)
    })
   }
  }

  if (_pickupMethods?.find((m) => m.id === shippingMethodId)) {
   setShowPickupOptions(PICKUP_OPTION_ON)
  }
 }, [availableShippingMethods])

 const handleEdit = () => {
  router.push(pathname + "?step=delivery", { scroll: false })
 }

 const handleSubmit = () => {
  router.push(pathname + "?step=payment", { scroll: false })
 }

 const handleSetShippingMethod = async (
  id: string,
  variant: "shipping" | "pickup"
 ) => {
  setError(null)

  if (variant === "pickup") {
   setShowPickupOptions(PICKUP_OPTION_ON)
  } else {
   setShowPickupOptions(PICKUP_OPTION_OFF)
  }

  let currentId: string | null = null
  setIsLoading(true)
  setShippingMethodId((prev) => {
   currentId = prev
   return id
  })

  await setShippingMethod({ cartId: cart.id, shippingMethodId: id })
   .catch((err) => {
    setShippingMethodId(currentId)

    setError(err.message)
   })
   .finally(() => {
    setIsLoading(false)
   })
 }

 useEffect(() => {
  setError(null)
 }, [isOpen])

  const isCompleted = !isOpen && (cart.shipping_methods?.length ?? 0) > 0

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
            02
          </span>
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
              DELIVERY METHOD
            </h2>
            {isCompleted && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono tracking-widest uppercase">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} />
                COMPLETED
              </span>
            )}
          </div>
        </div>

        {!isOpen &&
          cart?.shipping_address &&
          cart?.billing_address &&
          cart?.email &&
          (cart.shipping_methods?.length ?? 0) > 0 && (
            <button
              onClick={handleEdit}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-bone-white/60 hover:text-white transition-colors cursor-pointer"
              data-testid="edit-delivery-button"
            >
              <HugeiconsIcon icon={PencilEdit02Icon} size={14} />
              <span>EDIT</span>
            </button>
          )}
      </div>

      {isOpen ? (
        <div className="flex flex-col">
          <div className="mb-4">
            <span className="text-xs font-mono tracking-widest uppercase text-bone-white/70 block mb-1">
              SELECT DISPATCH OPTION
            </span>
            <span className="text-xs text-bone-white/40 font-light">
              All orders are handled via express air logistics with verified tracking numbers.
            </span>
          </div>

          <div data-testid="delivery-options-container" className="flex flex-col">
            {hasPickupOptions && (
              <RadioGroup
                value={showPickupOptions}
                onChange={(value) => {
                  const id = _pickupMethods.find(
                    (option) => !option.insufficient_inventory
                  )?.id

                  if (id) {
                    handleSetShippingMethod(id, "pickup")
                  }
                }}
                className="mb-3"
              >
                <Radio
                  value={PICKUP_OPTION_ON}
                  data-testid="delivery-option-radio"
                  className={clx(
                    "flex items-center justify-between p-4 sm:p-5 border transition-all duration-200 cursor-pointer",
                    showPickupOptions === PICKUP_OPTION_ON
                      ? "border-bone-white bg-bone-white/[0.04]"
                      : "border-bone-white/10 hover:border-bone-white/30 bg-bone-white/[0.01]"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <MedusaRadio
                      checked={showPickupOptions === PICKUP_OPTION_ON}
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-medium uppercase tracking-wider text-bone-white block">
                        LOCAL STORE PICKUP
                      </span>
                      <span className="text-[11px] font-mono text-bone-white/50 tracking-wider">
                        Collect directly from our flagship atelier
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-400 uppercase">
                    COMPLIMENTARY
                  </span>
                </Radio>
              </RadioGroup>
            )}

            <RadioGroup
              value={shippingMethodId}
              onChange={(v) => {
                if (v) {
                  return handleSetShippingMethod(v, "shipping")
                }
              }}
              className="flex flex-col gap-3"
            >
              {_shippingMethods?.map((option) => {
                const isDisabled =
                  option.price_type === "calculated" &&
                  !isLoadingPrices &&
                  typeof calculatedPricesMap[option.id] !== "number"

                const isSelected = option.id === shippingMethodId
                const price =
                  option.price_type === "flat"
                    ? option.amount
                    : calculatedPricesMap[option.id]

                return (
                  <Radio
                    key={option.id}
                    value={option.id}
                    data-testid="delivery-option-radio"
                    disabled={isDisabled}
                    className={clx(
                      "flex items-center justify-between p-4 sm:p-5 border transition-all duration-200 cursor-pointer",
                      isSelected
                        ? "border-bone-white bg-bone-white/[0.04]"
                        : "border-bone-white/10 hover:border-bone-white/30 bg-bone-white/[0.01]",
                      isDisabled && "opacity-40 cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <MedusaRadio checked={isSelected} />
                      <div>
                        <span className="text-xs sm:text-sm font-medium uppercase tracking-wider text-bone-white block">
                          {option.name}
                        </span>
                        <span className="text-[11px] font-mono text-bone-white/50 tracking-wider">
                          Express Pan-India Logistics &bull; Tracked Dispatch
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      {price === 0 ? (
                        <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
                          FREE
                        </span>
                      ) : typeof price === "number" ? (
                        <span className="text-xs sm:text-sm font-mono font-bold text-bone-white">
                          {convertToLocale({
                            amount: price,
                            currency_code: cart?.currency_code,
                          })}
                        </span>
                      ) : isLoadingPrices ? (
                        <span className="animate-spin inline-block text-bone-white/40">
                          <Loader />
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-bone-white/40">-</span>
                      )}
                    </div>
                  </Radio>
                )
              })}
            </RadioGroup>
          </div>

          {showPickupOptions === PICKUP_OPTION_ON && (
            <div className="mt-4 pt-4 border-t border-bone-white/10">
              <span className="text-xs font-mono tracking-widest uppercase text-bone-white/70 block mb-3">
                CHOOSE STORE LOCATION
              </span>
              <div data-testid="delivery-options-container" className="flex flex-col gap-3">
                <RadioGroup
                  value={shippingMethodId}
                  onChange={(v) => {
                    if (v) {
                      return handleSetShippingMethod(v, "pickup")
                    }
                  }}
                >
                  {_pickupMethods?.map((option) => {
                    const isSelected = option.id === shippingMethodId

                    return (
                      <Radio
                        key={option.id}
                        value={option.id}
                        disabled={option.insufficient_inventory}
                        data-testid="delivery-option-radio"
                        className={clx(
                          "flex items-center justify-between p-4 sm:p-5 border transition-all duration-200 cursor-pointer",
                          isSelected
                            ? "border-bone-white bg-bone-white/[0.04]"
                            : "border-bone-white/10 hover:border-bone-white/30 bg-bone-white/[0.01]",
                          option.insufficient_inventory && "opacity-40 cursor-not-allowed"
                        )}
                      >
                        <div className="flex items-start gap-4">
                          <MedusaRadio checked={isSelected} />
                          <div>
                            <span className="text-xs sm:text-sm font-medium uppercase tracking-wider text-bone-white block">
                              {option.name}
                            </span>
                            <span className="text-[11px] font-mono text-bone-white/50 tracking-wider">
                              {formatAddress(
                                (option as any).service_zone?.fulfillment_set?.location?.address
                              )}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-medium text-bone-white">
                          {option.amount === 0 ? "FREE" : convertToLocale({
                            amount: option.amount!,
                            currency_code: cart?.currency_code,
                          })}
                        </span>
                      </Radio>
                    )
                  })}
                </RadioGroup>
              </div>
            </div>
          )}

          <div className="mt-8">
            <ErrorMessage
              error={error}
              data-testid="delivery-option-error-message"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!cart.shipping_methods?.[0] || isLoading}
              className="w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-pointer shadow-xl disabled:opacity-40 disabled:cursor-not-allowed group"
              data-testid="submit-delivery-option-button"
            >
              <span>CONTINUE TO PAYMENT</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      ) : (
        <div>
          {cart && (cart.shipping_methods?.length ?? 0) > 0 ? (
            <div className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HugeiconsIcon icon={DeliveryTruck01Icon} size={18} className="text-bone-white/70" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block">
                    SELECTED DISPATCH METHOD
                  </span>
                  <span className="text-xs font-medium text-bone-white uppercase">
                    {cart.shipping_methods!.at(-1)!.name}
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-bone-white">
                {cart.shipping_methods!.at(-1)!.amount === 0
                  ? "FREE"
                  : convertToLocale({
                      amount: cart.shipping_methods!.at(-1)!.amount!,
                      currency_code: cart?.currency_code,
                    })}
              </span>
            </div>
          ) : (
            <div className="py-2">
              <span className="text-xs font-mono text-bone-white/40 uppercase">
                Awaiting delivery method selection
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Shipping

