import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div
      className="flex flex-col pt-28 sm:pt-32 md:pt-36 pb-20 w-full px-6 sm:px-10 md:px-16 lg:px-20 bg-ink-black text-bone-white min-h-screen"
      data-testid="account-page"
    >
      <div className="w-full max-w-[1920px] mx-auto flex-1 flex flex-col">
        {customer ? (
          <>
            {/* Top Dashboard Header & Breadcrumbs */}
            <div className="mb-8">
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-4">
                <LocalizedClientLink href="/" className="hover:text-bone-white transition-colors">
                  HOME
                </LocalizedClientLink>
                <span>/</span>
                <span className="text-bone-white">ACCOUNT</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-bone-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-bone-white/5 border border-bone-white/10 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-mono tracking-widest uppercase text-bone-white/70">
                      SIGNED IN
                    </span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight leading-none">
                    HELLO, {customer.first_name || "THERE"}
                  </h1>
                </div>

                <div className="text-xs font-mono text-bone-white/50 tracking-wider">
                  {customer.email}
                </div>
              </div>
            </div>

            {/* Main Layout Grid */}
            <div className="flex flex-col lg:flex-row lg:items-start w-full gap-8 lg:gap-12 flex-1">
              {/* Sidebar Navigation */}
              <div className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-32">
                <AccountNav customer={customer} />
              </div>

              {/* Main Content Area */}
              <div className="flex-1 w-full bg-ink-black/60 border border-bone-white/10 p-6 sm:p-8 md:p-10 backdrop-blur-md">
                {children}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 w-full">{children}</div>
        )}

        {/* Bottom Store Brand Pillars Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-16 border-t border-bone-white/10 text-center md:text-left">
          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              01 &bull; MATERIAL
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              RAW TEXTURED DENIM
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Engineered with heavyweight cotton twill built to hold its structured silhouette through years of wear.
            </p>
          </div>

          <div className="border-b md:border-b-0 md:border-r border-bone-white/10 pb-8 md:pb-0 md:pr-8">
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              02 &bull; LOGISTICS
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              PAN-INDIA EXPRESS
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              Express dispatch with end-to-end tracked delivery to all serviceable pin codes across India.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-mono tracking-widest text-bone-white/40 uppercase block mb-2">
              03 &bull; ASSURANCE
            </span>
            <h3 className="text-base font-normal text-bone-white uppercase tracking-wider mb-2">
              7-DAY SIZE EXCHANGES
            </h3>
            <p className="text-xs text-bone-white/60 font-light leading-relaxed">
              If the fit isn&apos;t 100% right, exchange for your preferred size within 7 days of delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
