"use client"

import { setAddresses } from "@lib/data/cart"
import compareAddresses from "@lib/util/compare-addresses"
import { HttpTypes } from "@medusajs/types"
import { useToggleState } from "@medusajs/ui"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useActionState } from "react"
import BillingAddress from "../billing_address"
import ErrorMessage from "../error-message"
import ShippingAddress from "../shipping-address"
import { SubmitButton } from "../submit-button"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  PencilEdit02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons"

const Addresses = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "address"

  const { state: sameAsBilling, toggle: toggleSameAsBilling } = useToggleState(
    cart?.shipping_address && cart?.billing_address
      ? compareAddresses(cart?.shipping_address, cart?.billing_address)
      : true
  )

  const handleEdit = () => {
    router.push(pathname + "?step=address")
  }

  const [message, formAction] = useActionState(setAddresses, null)
  const isCompleted = !isOpen && !!cart?.shipping_address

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
            01
          </span>
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-light text-bone-white uppercase tracking-wider font-sans">
              SHIPPING &amp; CONTACT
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
            data-testid="edit-address-button"
          >
            <HugeiconsIcon icon={PencilEdit02Icon} size={14} />
            <span>EDIT</span>
          </button>
        )}
      </div>

      {/* Step Body */}
      {isOpen ? (
        <form action={formAction}>
          <div className="pb-2">
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
            />

            {!sameAsBilling && (
              <div className="mt-8 pt-8 border-t border-bone-white/10">
                <div className="mb-4">
                  <h3 className="text-base font-light text-bone-white uppercase tracking-wider font-sans">
                    BILLING ADDRESS
                  </h3>
                  <p className="text-[11px] font-mono text-bone-white/50 tracking-wider">
                    Specify the billing address associated with your payment method.
                  </p>
                </div>

                <BillingAddress cart={cart} />
              </div>
            )}

            <SubmitButton
              className="mt-8 w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all text-xs font-medium uppercase tracking-[0.2em] flex items-center justify-center gap-3 cursor-pointer shadow-xl group"
              data-testid="submit-address-button"
            >
              <span>CONTINUE TO DELIVERY</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </SubmitButton>

            <ErrorMessage error={message} data-testid="address-error-message" />
          </div>
        </form>
      ) : (
        <div>
          {cart && cart.shipping_address ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              {/* Shipping Address Summary */}
              <div
                className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex flex-col justify-between"
                data-testid="shipping-address-summary"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block mb-2">
                    SHIPPING TO
                  </span>
                  <p className="text-xs font-medium text-bone-white uppercase mb-1">
                    {cart.shipping_address.first_name}{" "}
                    {cart.shipping_address.last_name}
                  </p>
                  <p className="text-xs text-bone-white/70 font-light leading-relaxed">
                    {cart.shipping_address.address_1}
                    {cart.shipping_address.address_2 && `, ${cart.shipping_address.address_2}`}
                  </p>
                  <p className="text-xs text-bone-white/70 font-light">
                    {cart.shipping_address.city}, {cart.shipping_address.postal_code}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-bone-white/50 uppercase mt-3 pt-2 border-t border-bone-white/5">
                  {cart.shipping_address.country_code}
                </span>
              </div>

              {/* Contact Summary */}
              <div
                className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex flex-col justify-between"
                data-testid="shipping-contact-summary"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block mb-2">
                    CONTACT DETAILS
                  </span>
                  <p className="text-xs font-mono text-bone-white break-all mb-2">
                    {cart.email}
                  </p>
                  <p className="text-xs font-mono text-bone-white/70">
                    {cart.shipping_address.phone || "No phone provided"}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-bone-white/40 uppercase mt-3 pt-2 border-t border-bone-white/5">
                  NOTIFICATION CHANNEL
                </span>
              </div>

              {/* Billing Summary */}
              <div
                className="p-4 bg-bone-white/[0.015] border border-bone-white/10 flex flex-col justify-between"
                data-testid="billing-address-summary"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-bone-white/40 block mb-2">
                    BILLING ADDRESS
                  </span>
                  {sameAsBilling ? (
                    <p className="text-xs text-bone-white/70 font-light leading-relaxed">
                      Same as shipping address.
                    </p>
                  ) : (
                    <div>
                      <p className="text-xs font-medium text-bone-white uppercase mb-1">
                        {cart.billing_address?.first_name}{" "}
                        {cart.billing_address?.last_name}
                      </p>
                      <p className="text-xs text-bone-white/70 font-light leading-relaxed">
                        {cart.billing_address?.address_1}
                      </p>
                      <p className="text-xs text-bone-white/70 font-light">
                        {cart.billing_address?.city}, {cart.billing_address?.postal_code}
                      </p>
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-mono text-bone-white/40 uppercase mt-3 pt-2 border-t border-bone-white/5">
                  {sameAsBilling ? "MATCHED" : cart.billing_address?.country_code?.toUpperCase()}
                </span>
              </div>
            </div>
          ) : (
            <div className="py-4 text-center">
              <span className="text-xs font-mono text-bone-white/40 uppercase">
                Awaiting shipping address entry
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Addresses

