import { Dialog, Transition } from "@headlessui/react"
import React, { Fragment, useMemo } from "react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { getProductPrice } from "@lib/util/get-product-price"
import OptionSelect from "./option-select"
import { HttpTypes } from "@medusajs/types"
import { isSimpleProduct } from "@lib/util/product"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
  options: Record<string, string | undefined>
  updateOptions: (title: string, value: string) => void
  inStock?: boolean
  handleAddToCart: () => void
  isAdding?: boolean
  show: boolean
  optionsDisabled: boolean
}

const MobileActions: React.FC<MobileActionsProps> = ({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}) => {
  const { state, open, close } = useToggleState()

  const price = getProductPrice({
    product: product,
    variantId: variant?.id,
  })

  const selectedPrice = useMemo(() => {
    if (!price) {
      return null
    }
    const { variantPrice, cheapestPrice } = price
    return variantPrice || cheapestPrice || null
  }, [price])

  const isSimple = isSimpleProduct(product)

  const allOptionsSelected = useMemo(() => {
    if (!product.options) return true
    return product.options.every((option) => !!options[option.id])
  }, [product.options, options])

  return (
    <>
      <div
        className={`lg:hidden inset-x-0 bottom-0 fixed z-50 ${
          !show ? "pointer-events-none" : ""
        }`}
      >
        <Transition
          as={Fragment}
          show={show}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0 translate-y-full"
          enterTo="opacity-100 translate-y-0"
          leave="ease-in duration-300"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-full"
        >
          <div
            className="bg-ink-black/95 backdrop-blur-md flex flex-col gap-y-3 justify-center items-center p-4 h-full w-full border-t border-bone-white/10 shadow-2xl text-bone-white"
            data-testid="mobile-actions"
          >
            {/* Top Bar: Title & Price */}
            <div className="flex items-center justify-between w-full text-xs font-normal tracking-wider uppercase border-b border-bone-white/10 pb-2">
              <span
                data-testid="mobile-title"
                className="text-white truncate max-w-[200px]"
                style={{ color: "#FFFFFF" }}
              >
                {product.title}
              </span>
              {selectedPrice ? (
                <div className="flex items-baseline gap-2">
                  {selectedPrice.price_type === "sale" && (
                    <span className="line-through text-bone-white/40 text-[11px]">
                      {selectedPrice.original_price}
                    </span>
                  )}
                  <span
                    className="!text-white text-white font-normal"
                    style={{ color: "#FFFFFF" }}
                  >
                    {selectedPrice.calculated_price}
                  </span>
                </div>
              ) : (
                <span className="text-bone-white/40 text-[11px]">AVAILABLE</span>
              )}
            </div>

            {/* Action Buttons Row */}
            <div className={`grid w-full gap-3 ${isSimple ? "grid-cols-1" : "grid-cols-2"}`}>
              {!isSimple && (
                <button
                  type="button"
                  onClick={open}
                  className="w-full h-12 px-4 border border-bone-white/20 bg-ink-black text-bone-white hover:border-bone-white transition-colors flex items-center justify-between text-xs font-normal uppercase tracking-wider cursor-pointer"
                  data-testid="mobile-actions-button"
                >
                  <span className="truncate mr-2">
                    {allOptionsSelected
                      ? Object.values(options).join(" / ")
                      : "SELECT SIZE"}
                  </span>
                  <HugeiconsIcon icon={ArrowDown02Icon} size={14} className="shrink-0 text-bone-white/60" />
                </button>
              )}

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock || !variant || !allOptionsSelected || isAdding}
                className="w-full h-12 px-4 bg-bone-white !text-ink-black text-ink-black border border-bone-white hover:bg-transparent hover:!text-bone-white hover:text-bone-white transition-all text-xs font-normal uppercase tracking-wider flex items-center justify-center cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed select-none"
                data-testid="mobile-cart-button"
              >
                {isAdding
                  ? "ADDING..."
                  : !allOptionsSelected
                  ? "SELECT SIZE"
                  : !inStock || !variant
                  ? "OUT OF STOCK"
                  : "ADD TO BAG"}
              </button>
            </div>
          </div>
        </Transition>
      </div>

      {/* Mobile Drawer Modal for Options Selection */}
      <Transition appear show={state} as={Fragment}>
        <Dialog as="div" className="relative z-[75]" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-ink-black/80 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed bottom-0 inset-x-0">
            <div className="flex min-h-full h-full items-center justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-full"
                enterTo="opacity-100 translate-y-0"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-full"
              >
                <Dialog.Panel
                  className="w-full max-w-lg mx-auto bg-ink-black border-t border-bone-white/20 text-left flex flex-col p-6 shadow-2xl"
                  data-testid="mobile-actions-modal"
                >
                  <div className="w-full flex items-center justify-between pb-4 border-b border-bone-white/10 mb-6">
                    <span className="text-xs font-mono tracking-widest text-bone-white/50 uppercase">
                      SELECT SPECIFICATIONS
                    </span>
                    <button
                      type="button"
                      onClick={close}
                      className="w-9 h-9 border border-bone-white/20 flex justify-center items-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-colors cursor-pointer"
                      data-testid="close-modal-button"
                    >
                      <HugeiconsIcon icon={Cancel01Icon} size={16} />
                    </button>
                  </div>

                  {(product.variants?.length ?? 0) > 1 && (
                    <div className="flex flex-col gap-y-6">
                      {(product.options || []).map((option) => {
                        return (
                          <div key={option.id}>
                            <OptionSelect
                              option={option}
                              current={options[option.id]}
                              updateOption={updateOptions}
                              title={option.title ?? ""}
                              disabled={optionsDisabled}
                            />
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="mt-8 pt-4 border-t border-bone-white/10">
                    <button
                      type="button"
                      onClick={close}
                      className="w-full h-12 bg-bone-white !text-ink-black text-ink-black border border-bone-white hover:bg-transparent hover:!text-bone-white hover:text-bone-white transition-all text-xs font-normal uppercase tracking-wider flex items-center justify-center cursor-pointer"
                    >
                      CONFIRM SELECTION
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileActions
