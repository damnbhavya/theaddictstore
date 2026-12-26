"use client"

import React from "react"
import { applyPromotions } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "../error-message"
import { HugeiconsIcon } from "@hugeicons/react"
import { Delete02Icon, Ticket01Icon } from "@hugeicons/core-free-icons"

type DiscountCodeProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

const DiscountCode: React.FC<DiscountCodeProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  const { promotions = [] } = cart
  const removePromotionCode = async (code: string) => {
    const validPromotions = promotions.filter(
      (promotion) => promotion.code !== code
    )

    await applyPromotions(
      validPromotions.filter((p) => p.code !== undefined).map((p) => p.code!)
    )
  }

  const addPromotionCode = async (formData: FormData) => {
    setErrorMessage("")

    const code = formData.get("code")
    if (!code) {
      return
    }
    const input = document.getElementById("promotion-input") as HTMLInputElement
    const codes = promotions
      .filter((p) => p.code !== undefined)
      .map((p) => p.code!)
    codes.push(code.toString())

    try {
      await applyPromotions(codes)
    } catch (e: any) {
      setErrorMessage(e.message)
    }

    if (input) {
      input.value = ""
    }
  }

  return (
    <div className="w-full flex flex-col">
      <div className="text-sm">
        <form action={(a) => addPromotionCode(a)} className="w-full mb-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-bone-white/70 hover:text-white transition-colors cursor-pointer"
              data-testid="add-discount-button"
            >
              <HugeiconsIcon icon={Ticket01Icon} size={15} />
              <span>{isOpen ? "HIDE PROMO CODE" : "+ ADD PROMO CODE"}</span>
            </button>
          </div>

          {isOpen && (
            <div className="mt-3">
              <div className="flex w-full gap-2">
                <input
                  className="flex-1 h-11 px-4 bg-ink-black/60 border border-bone-white/15 text-bone-white text-xs font-mono uppercase placeholder:text-bone-white/35 focus:border-bone-white focus:outline-none transition-colors"
                  id="promotion-input"
                  name="code"
                  type="text"
                  autoFocus={false}
                  placeholder="ENTER PROMO CODE"
                  data-testid="discount-input"
                />
                <button
                  type="submit"
                  className="px-5 h-11 bg-bone-white text-ink-black border border-bone-white text-xs font-mono font-medium uppercase tracking-wider hover:bg-transparent hover:text-bone-white transition-all cursor-pointer"
                  data-testid="discount-apply-button"
                >
                  APPLY
                </button>
              </div>

              <ErrorMessage
                error={errorMessage}
                data-testid="discount-error-message"
              />
            </div>
          )}
        </form>

        {promotions.length > 0 && (
          <div className="w-full flex flex-col gap-2 mt-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block">
              APPLIED PROMOTIONS
            </span>

            {promotions.map((promotion) => {
              return (
                <div
                  key={promotion.id}
                  className="flex items-center justify-between w-full p-2.5 bg-bone-white/[0.03] border border-bone-white/10"
                  data-testid="discount-row"
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-bone-white">
                    <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                      {promotion.code}
                    </span>
                    {promotion.application_method?.value !== undefined && (
                      <span className="text-bone-white/70 text-[11px]">
                        (
                        {promotion.application_method.type === "percentage"
                          ? `${promotion.application_method.value}% OFF`
                          : `${convertToLocale({
                              amount: +promotion.application_method.value,
                              currency_code:
                                promotion.application_method.currency_code ||
                                cart.currency_code,
                            })} OFF`}
                        )
                      </span>
                    )}
                  </div>

                  {!promotion.is_automatic && (
                    <button
                      className="text-bone-white/40 hover:text-red-400 transition-colors p-1 cursor-pointer"
                      onClick={() => {
                        if (!promotion.code) {
                          return
                        }
                        removePromotionCode(promotion.code)
                      }}
                      data-testid="remove-discount-button"
                      aria-label="Remove discount code"
                    >
                      <HugeiconsIcon icon={Delete02Icon} size={15} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscountCode
