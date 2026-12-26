"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  PackageIcon,
  Location01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const completion = getProfileCompletion(customer)
  const addressCount = customer?.addresses?.length || 0
  const ordersCount = orders?.length || 0

  return (
    <div className="w-full flex flex-col gap-y-10" data-testid="overview-page-wrapper">
      {/* ── TOP GREETING & STATUS BANNER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-bone-white/10 gap-3">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
            OVERVIEW
          </span>
          <h2
            className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight"
            data-testid="welcome-message"
            data-value={customer?.first_name}
          >
            WELCOME, {customer?.first_name || "THERE"}
          </h2>
        </div>

        <div className="text-xs font-mono text-bone-white/60 tracking-wider">
          SIGNED IN AS:{" "}
          <span
            className="text-bone-white font-normal"
            data-testid="customer-email"
            data-value={customer?.email}
          >
            {customer?.email}
          </span>
        </div>
      </div>

      {/* ── METRICS / KEY STATS CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Profile Card */}
        <LocalizedClientLink
          href="/account/profile"
          className="group border border-bone-white/10 p-5 bg-ink-black/40 hover:bg-bone-white/5 hover:border-bone-white/30 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
              01 // PROFILE
            </span>
            <HugeiconsIcon icon={UserIcon} size={16} className="text-bone-white/40 group-hover:text-bone-white transition-colors" />
          </div>

          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span
                className="text-3xl sm:text-4xl font-light text-bone-white tracking-tight"
                data-testid="customer-profile-completion"
                data-value={completion}
              >
                {completion}%
              </span>
              <span className="text-xs font-mono text-bone-white/50 uppercase">
                COMPLETE
              </span>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full h-1 bg-bone-white/10 overflow-hidden">
              <div
                className="h-full bg-bone-white transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </LocalizedClientLink>

        {/* Addresses Card */}
        <LocalizedClientLink
          href="/account/addresses"
          className="group border border-bone-white/10 p-5 bg-ink-black/40 hover:bg-bone-white/5 hover:border-bone-white/30 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
              02 // ADDRESSES
            </span>
            <HugeiconsIcon icon={Location01Icon} size={16} className="text-bone-white/40 group-hover:text-bone-white transition-colors" />
          </div>

          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span
                className="text-3xl sm:text-4xl font-light text-bone-white tracking-tight"
                data-testid="addresses-count"
                data-value={addressCount}
              >
                {addressCount}
              </span>
              <span className="text-xs font-mono text-bone-white/50 uppercase">
                SAVED
              </span>
            </div>
            <span className="text-xs font-mono text-bone-white/50 group-hover:text-bone-white transition-colors inline-flex items-center gap-1">
              VIEW ADDRESSES <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </span>
          </div>
        </LocalizedClientLink>

        {/* Orders Card */}
        <LocalizedClientLink
          href="/account/orders"
          className="group border border-bone-white/10 p-5 bg-ink-black/40 hover:bg-bone-white/5 hover:border-bone-white/30 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
              03 // ORDERS
            </span>
            <HugeiconsIcon icon={PackageIcon} size={16} className="text-bone-white/40 group-hover:text-bone-white transition-colors" />
          </div>

          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl sm:text-4xl font-light text-bone-white tracking-tight">
                {ordersCount}
              </span>
              <span className="text-xs font-mono text-bone-white/50 uppercase">
                ORDERS
              </span>
            </div>
            <span className="text-xs font-mono text-bone-white/50 group-hover:text-bone-white transition-colors inline-flex items-center gap-1">
              VIEW ORDERS <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </span>
          </div>
        </LocalizedClientLink>
      </div>

      {/* ── RECENT ORDERS SECTION ── */}
      <div className="flex flex-col gap-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-bone-white/10">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block">
              ORDERS
            </span>
            <h3 className="text-lg font-light text-bone-white uppercase tracking-tight">
              RECENT ORDERS
            </h3>
          </div>
          {orders && orders.length > 0 && (
            <LocalizedClientLink
              href="/account/orders"
              className="text-xs font-mono text-bone-white/60 hover:text-bone-white uppercase tracking-wider transition-colors inline-flex items-center gap-1"
            >
              VIEW ALL ({orders.length}) <HugeiconsIcon icon={ArrowRight02Icon} size={12} />
            </LocalizedClientLink>
          )}
        </div>

        <ul className="flex flex-col gap-y-4" data-testid="orders-wrapper">
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => {
              return (
                <li key={order.id} data-testid="order-wrapper" data-value={order.id}>
                  <LocalizedClientLink
                    href={`/account/orders/details/${order.id}`}
                    className="group block border border-bone-white/10 bg-ink-black/40 hover:bg-bone-white/5 hover:border-bone-white/30 transition-all p-5 sm:p-6"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left: Order Info */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 text-xs font-mono">
                        <div>
                          <span className="text-bone-white/40 uppercase tracking-widest block mb-1">
                            ORDER ID
                          </span>
                          <span
                            className="text-sm font-normal text-bone-white uppercase"
                            data-testid="order-id"
                            data-value={order.display_id}
                          >
                            #{order.display_id}
                          </span>
                        </div>

                        <div>
                          <span className="text-bone-white/40 uppercase tracking-widest block mb-1">
                            DATE PLACED
                          </span>
                          <span className="text-sm text-bone-white/80" data-testid="order-created-date">
                            {new Date(order.created_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>

                        <div>
                          <span className="text-bone-white/40 uppercase tracking-widest block mb-1">
                            TOTAL AMOUNT
                          </span>
                          <span className="text-sm text-bone-white font-normal" data-testid="order-amount">
                            {convertToLocale({
                              amount: order.total,
                              currency_code: order.currency_code,
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Right: Status Pill & View Button */}
                      <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-bone-white/10">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>CONFIRMED</span>
                        </div>

                        <button
                          type="button"
                          className="flex items-center gap-2 text-xs font-mono tracking-widest text-bone-white uppercase group-hover:translate-x-1 transition-transform"
                          data-testid="open-order-button"
                        >
                          <span className="hidden sm:inline">DETAILS</span>
                          <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
                        </button>
                      </div>
                    </div>
                  </LocalizedClientLink>
                </li>
              )
            })
          ) : (
            <div
              className="border border-bone-white/10 bg-ink-black/40 p-8 sm:p-12 flex flex-col items-center justify-center text-center"
              data-testid="no-orders-message"
            >
              <div className="w-12 h-12 rounded-full bg-bone-white/5 border border-bone-white/10 flex items-center justify-center text-bone-white/50 mb-4">
                <HugeiconsIcon icon={PackageIcon} size={22} />
              </div>
              <h4 className="text-lg font-light text-bone-white uppercase tracking-tight mb-2">
                NO ORDERS YET
              </h4>
              <p className="text-xs sm:text-sm text-bone-white/60 font-light max-w-sm mb-6">
                You haven&apos;t placed any orders yet. Browse our store to get started.
              </p>
              <LocalizedClientLink
                href="/store"
                className="px-6 py-3 bg-bone-white text-ink-black font-mono text-xs tracking-widest uppercase hover:bg-transparent hover:text-bone-white border border-bone-white transition-all inline-flex items-center gap-2"
              >
                <span>BROWSE STORE</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </LocalizedClientLink>
            </div>
          )}
        </ul>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
