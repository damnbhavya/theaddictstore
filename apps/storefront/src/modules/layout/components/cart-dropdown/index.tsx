"use client"

import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { usePathname } from "next/navigation"
import { Fragment, useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { ShoppingBag01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

const CartDropdown = ({
  cart: cartState,
}: {
  cart?: HttpTypes.StoreCart | null
}) => {
  const [activeTimer, setActiveTimer] = useState<
    ReturnType<typeof setTimeout> | undefined
  >(undefined)
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false)

  const open = () => setCartDropdownOpen(true)
  const close = () => setCartDropdownOpen(false)

  const totalItems =
    cartState?.items?.reduce((acc, item) => {
      return acc + item.quantity
    }, 0) || 0

  const subtotal = cartState?.subtotal ?? 0
  const itemRef = useRef<number>(totalItems || 0)

  const timedOpen = () => {
    open()

    const timer = setTimeout(close, 5000)

    setActiveTimer(timer)
  }

  const openAndCancel = () => {
    if (activeTimer) {
      clearTimeout(activeTimer)
    }

    open()
  }

  // Clean up the timer when the component unmounts
  useEffect(() => {
    return () => {
      if (activeTimer) {
        clearTimeout(activeTimer)
      }
    }
  }, [activeTimer])

  const pathname = usePathname()

  useEffect(() => {
    if (itemRef.current !== totalItems && !pathname.includes("/cart")) {
      timedOpen()
    }
    itemRef.current = totalItems
  }, [totalItems, pathname])

  const pathSegments = pathname?.split("/").filter(Boolean) || []
  const isCartPage = pathSegments.length > 0 && pathSegments[pathSegments.length - 1] === "cart"

  const isMounted = useRef(false)
  const prevCountRef = useRef(totalItems)
  const [quantityBump, setQuantityBump] = useState(false)

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true
      prevCountRef.current = totalItems
      return
    }
    if (prevCountRef.current !== totalItems) {
      setQuantityBump(true)
      const timer = setTimeout(() => setQuantityBump(false), 500)
      prevCountRef.current = totalItems
      return () => clearTimeout(timer)
    }
  }, [totalItems])

  return (
    <div
      className="h-full z-50"
      onMouseEnter={openAndCancel}
      onMouseLeave={close}
    >
      <Popover className="relative h-full flex items-center">
        <PopoverButton as="div" className="h-full focus:outline-none flex items-center cursor-pointer">
          <LocalizedClientLink
            className={`relative flex items-center justify-center p-2 lg:px-3 lg:py-1.5 lg:gap-2 st text-xs md:text-sm uppercase tracking-wider transition-colors rounded-sm hover:bg-bone-white/10 hover:border-bone-white/15 border border-transparent ${
              isCartPage
                ? "text-white font-medium bg-transparent"
                : "text-bone-white/70 hover:text-white bg-transparent font-normal"
            }`}
            href="/cart"
            data-testid="nav-cart-link"
            aria-label={`Cart with ${totalItems} items`}
          >
            <motion.div
              key={`cart-icon-${isCartPage ? "active" : "inactive"}-${quantityBump ? "bump-" + totalItems : "idle"}`}
              animate={
                isCartPage || quantityBump
                  ? { scale: [1, 1.3, 0.95, 1.05, 1], rotate: [0, -8, 6, -3, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex items-center justify-center shrink-0"
            >
              <HugeiconsIcon icon={ShoppingBag01Icon} size={20} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={`mobile-badge-${totalItems}`}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: [1.5, 1], opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 600, damping: 18 }}
                    className="lg:hidden absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold flex items-center justify-center leading-none shadow-md"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
            <span className="hidden lg:inline">
              Cart (
              {totalItems > 0 ? (
                <motion.span
                  key={`desktop-count-${totalItems}`}
                  initial={{ scale: 1.6, y: -2 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="font-mono font-bold inline-block text-red-500"
                >
                  {totalItems}
                </motion.span>
              ) : (
                <span className="text-bone-white/50 font-mono">
                  0
                </span>
              )}
              )
            </span>
          </LocalizedClientLink>
        </PopoverButton>
        <Transition
          show={cartDropdownOpen}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <PopoverPanel
            static
            className="hidden small:block absolute top-[calc(100%+8px)] right-0 bg-ink-black border border-bone-white/20 w-[420px] text-bone-white shadow-2xl z-50"
            data-testid="nav-cart-dropdown"
          >
            <div className="p-4 flex items-center justify-between border-b border-bone-white/10">
              <span className="text-xs font-mono tracking-widest text-bone-white/50 uppercase">
                BAG ({totalItems})
              </span>
              <LocalizedClientLink
                href="/cart"
                onClick={close}
                className="text-[11px] font-normal tracking-wider text-bone-white/70 hover:text-white uppercase transition-colors"
              >
                VIEW FULL CART &rarr;
              </LocalizedClientLink>
            </div>
            {cartState && cartState.items?.length ? (
              <>
                <div className="overflow-y-scroll max-h-[380px] p-4 flex flex-col gap-y-4 no-scrollbar divide-y divide-bone-white/10">
                  {cartState.items
                    .sort((a, b) => {
                      return (a.created_at ?? "") > (b.created_at ?? "")
                        ? -1
                        : 1
                    })
                    .map((item) => (
                      <div
                        className="grid grid-cols-[80px_1fr] gap-x-4 pt-4 first:pt-0"
                        key={item.id}
                        data-testid="cart-item"
                      >
                        <LocalizedClientLink
                          href={`/products/${item.product_handle}`}
                          className="w-20 aspect-[3/4] border border-bone-white/10 overflow-hidden block"
                        >
                          <Thumbnail
                            thumbnail={item.thumbnail}
                            images={item.variant?.product?.images}
                            size="3:4"
                          />
                        </LocalizedClientLink>
                        <div className="flex flex-col justify-between flex-1 min-w-0">
                          <div className="flex flex-col gap-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-xs font-normal text-white uppercase tracking-wide truncate">
                                <LocalizedClientLink
                                  href={`/products/${item.product_handle}`}
                                  data-testid="product-link"
                                >
                                  {item.title}
                                </LocalizedClientLink>
                              </h3>
                              <div className="shrink-0 text-xs font-normal text-white">
                                <LineItemPrice
                                  item={item}
                                  style="tight"
                                  currencyCode={cartState.currency_code}
                                />
                              </div>
                            </div>
                            <div className="text-[11px] text-bone-white/60">
                              <LineItemOptions
                                variant={item.variant}
                                data-testid="cart-item-variant"
                                data-value={item.variant}
                              />
                            </div>
                            <span
                              className="text-[11px] font-mono text-bone-white/40 uppercase"
                              data-testid="cart-item-quantity"
                              data-value={item.quantity}
                            >
                              QTY: {item.quantity}
                            </span>
                          </div>
                          <div className="mt-2 flex justify-start">
                            <DeleteButton
                              id={item.id}
                              className="text-[10px] uppercase font-mono tracking-widest text-bone-white/40 hover:text-red-400 transition-colors"
                              data-testid="cart-item-remove-button"
                            >
                              REMOVE
                            </DeleteButton>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="p-4 border-t border-bone-white/10 bg-ink-black/60 flex flex-col gap-y-3">
                  <div className="flex items-center justify-between text-xs tracking-wider uppercase">
                    <span className="text-bone-white/60 font-light">
                      SUBTOTAL (EXCL. TAX)
                    </span>
                    <span
                      className="text-sm font-normal text-white"
                      style={{ color: "#FFFFFF" }}
                      data-testid="cart-subtotal"
                      data-value={subtotal}
                    >
                      {convertToLocale({
                        amount: subtotal,
                        currency_code: cartState.currency_code,
                      })}
                    </span>
                  </div>
                  <LocalizedClientLink href="/cart" passHref onClick={close}>
                    <button
                      type="button"
                      className="w-full h-12 bg-bone-white !text-ink-black text-ink-black border border-bone-white hover:bg-transparent hover:!text-bone-white hover:text-bone-white transition-all text-xs font-normal uppercase tracking-wider flex items-center justify-center cursor-pointer"
                      data-testid="go-to-cart-button"
                    >
                      PROCEED TO CHECKOUT
                    </button>
                  </LocalizedClientLink>
                </div>
              </>
            ) : (
              <div className="py-12 px-6 flex flex-col items-center justify-center text-center">
                <HugeiconsIcon icon={ShoppingBag01Icon} size={28} className="text-bone-white/30 mb-3" />
                <span className="text-xs font-normal uppercase tracking-wider text-bone-white/70 mb-4">
                  YOUR BAG IS EMPTY
                </span>
                <LocalizedClientLink href="/store" onClick={close}>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-bone-white/30 text-bone-white text-xs font-normal tracking-wider uppercase hover:border-bone-white hover:bg-bone-white hover:text-ink-black transition-all cursor-pointer"
                  >
                    <span>EXPLORE PIECES</span>
                    <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
                  </button>
                </LocalizedClientLink>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    </div>
  )
}

export default CartDropdown
