"use client"

import { useState } from "react"
import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  DeliveryTruck01Icon,
  Exchange01Icon,
  FavouriteIcon,
  SecurityCheckIcon,
  UserAccountIcon,
} from "@hugeicons/core-free-icons"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState<LOGIN_VIEW>(LOGIN_VIEW.SIGN_IN)

  return (
    <div className="w-full max-w-[1920px] mx-auto">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-bone-white/50 uppercase mb-8">
        <LocalizedClientLink href="/" className="hover:text-bone-white transition-colors">
          HOME
        </LocalizedClientLink>
        <span>/</span>
        <span className="text-bone-white">ACCOUNT</span>
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-16">
        {/* Left Column: Member Perks */}
        <div className="lg:col-span-5 flex flex-col gap-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-bone-white/5 border border-bone-white/10 mb-4">
              <span className="text-[10px] font-mono tracking-widest uppercase text-bone-white/60">
                THE ADDICT STORE
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-bone-white uppercase tracking-tight leading-tight">
              YOUR ACCOUNT
            </h1>
            <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-3 leading-relaxed">
              Access your orders, track shipments, and manage your wishlist and addresses in one place.
            </p>
          </div>

          {/* Member Benefits List */}
          <div className="border border-bone-white/10 bg-ink-black/60 divide-y divide-bone-white/10">
            <div className="p-5 flex items-start gap-4">
              <div className="p-2.5 bg-bone-white/5 border border-bone-white/10 text-bone-white shrink-0 mt-0.5">
                <HugeiconsIcon icon={DeliveryTruck01Icon} size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                  01 &bull; LOGISTICS
                </span>
                <h3 className="text-sm font-normal text-bone-white uppercase tracking-wider mb-1">
                  PAN-INDIA EXPRESS DISPATCH
                </h3>
                <p className="text-xs text-bone-white/60 font-light leading-relaxed">
                  Real-time SMS and email tracking links dispatched immediately once carrier accepts package handover.
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-4">
              <div className="p-2.5 bg-bone-white/5 border border-bone-white/10 text-bone-white shrink-0 mt-0.5">
                <HugeiconsIcon icon={Exchange01Icon} size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                  02 &bull; EXCHANGES
                </span>
                <h3 className="text-sm font-normal text-bone-white uppercase tracking-wider mb-1">
                  7-DAY SIZE EXCHANGES
                </h3>
                <p className="text-xs text-bone-white/60 font-light leading-relaxed">
                  Fast size swaps direct from your account if the fit isn&apos;t completely right.
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-4">
              <div className="p-2.5 bg-bone-white/5 border border-bone-white/10 text-bone-white shrink-0 mt-0.5">
                <HugeiconsIcon icon={FavouriteIcon} size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                  03 &bull; WISHLIST
                </span>
                <h3 className="text-sm font-normal text-bone-white uppercase tracking-wider mb-1">
                  SAVED WISHLIST
                </h3>
                <p className="text-xs text-bone-white/60 font-light leading-relaxed">
                  Save your favorite pieces and easily add them to your cart when you&apos;re ready.
                </p>
              </div>
            </div>

            <div className="p-5 flex items-start gap-4">
              <div className="p-2.5 bg-bone-white/5 border border-bone-white/10 text-bone-white shrink-0 mt-0.5">
                <HugeiconsIcon icon={UserAccountIcon} size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase block mb-1">
                  04 &bull; CHECKOUT
                </span>
                <h3 className="text-sm font-normal text-bone-white uppercase tracking-wider mb-1">
                  FASTER CHECKOUT
                </h3>
                <p className="text-xs text-bone-white/60 font-light leading-relaxed">
                  Saved delivery addresses for seamless, quick checkout.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form Container with Tab Segmenter */}
        <div className="lg:col-span-7">
          <div className="border border-bone-white/10 bg-ink-black/80 backdrop-blur-md">
            {/* Top Switcher Segment */}
            <div className="grid grid-cols-2 border-b border-bone-white/10 divide-x divide-bone-white/10 text-center text-xs font-mono tracking-widest uppercase">
              <button
                type="button"
                onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
                className={`py-4 sm:py-5 transition-colors cursor-pointer select-none flex items-center justify-center gap-2 ${
                  currentView === LOGIN_VIEW.SIGN_IN
                    ? "bg-bone-white text-ink-black font-medium"
                    : "text-bone-white/60 hover:text-bone-white hover:bg-bone-white/5"
                }`}
              >
                <span>SIGN IN</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
                className={`py-4 sm:py-5 transition-colors cursor-pointer select-none flex items-center justify-center gap-2 ${
                  currentView === LOGIN_VIEW.REGISTER
                    ? "bg-bone-white text-ink-black font-medium"
                    : "text-bone-white/60 hover:text-bone-white hover:bg-bone-white/5"
                }`}
              >
                <span>CREATE ACCOUNT</span>
              </button>
            </div>

            {/* Form Body Area */}
            <div className="p-6 sm:p-10 md:p-12">
              {currentView === LOGIN_VIEW.SIGN_IN ? (
                <Login setCurrentView={setCurrentView} />
              ) : (
                <Register setCurrentView={setCurrentView} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginTemplate
