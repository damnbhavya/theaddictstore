"use client"

import React, { useState } from "react"
import AddAddress from "../address-card/add-address"
import EditAddress from "../address-card/edit-address-modal"
import { HttpTypes } from "@medusajs/types"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, ArrowDown01Icon, Location01Icon } from "@hugeicons/core-free-icons"

type AddressBookProps = {
  customer: HttpTypes.StoreCustomer
  region: HttpTypes.StoreRegion
}

const AddressBook: React.FC<AddressBookProps> = ({ customer, region }) => {
  const { addresses } = customer
  const [isAdding, setIsAdding] = useState(addresses.length === 0)

  return (
    <div className="w-full flex flex-col gap-y-8">
      {/* Add New Address Accordion / Card */}
      <div className="border border-bone-white/10 bg-ink-black/40 transition-colors">
        <button
          type="button"
          className="w-full p-5 flex items-center justify-between hover:bg-bone-white/[0.03] transition-colors text-left"
          onClick={() => setIsAdding(!isAdding)}
          aria-expanded={isAdding}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-none border border-bone-white/10 bg-ink-black flex items-center justify-center text-bone-white">
              <HugeiconsIcon icon={Add01Icon} size={16} />
            </span>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider text-bone-white">
                Add New Address
              </h3>
              <p className="text-xs text-bone-white/60 font-light mt-0.5">
                Add a shipping address for faster checkout
              </p>
            </div>
          </div>
          <span className="text-bone-white/60 hover:text-bone-white transition-transform duration-300 flex items-center justify-center w-6 h-6">
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              size={18}
              className={`transform transition-transform duration-300 ${
                isAdding ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>

        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            isAdding ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="p-6 border-t border-bone-white/10 bg-ink-black/80">
              <AddAddress
                region={region}
                addresses={addresses}
                onClose={() => setIsAdding(false)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Saved Addresses Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-bone-white/60">
              Saved Addresses
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-bone-white/10 text-bone-white border border-bone-white/10">
              {addresses.length}
            </span>
          </div>
        </div>

        {addresses.length === 0 ? (
          <div className="border border-dashed border-bone-white/20 p-12 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 border border-bone-white/10 flex items-center justify-center text-bone-white/40 mb-4">
              <HugeiconsIcon icon={Location01Icon} size={24} />
            </div>
            <h4 className="text-sm font-medium uppercase tracking-wider text-bone-white mb-1">
              No Saved Addresses
            </h4>
            <p className="text-xs text-bone-white/60 font-light max-w-sm mb-4">
              You haven&apos;t saved any addresses yet. Add an address above to make checkout faster.
            </p>
            <button
              onClick={() => setIsAdding(true)}
              className="text-xs font-mono uppercase tracking-wider text-bone-white border border-bone-white/30 px-4 py-2 hover:bg-bone-white hover:text-ink-black transition-colors"
            >
              Add Address
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((address) => (
              <EditAddress region={region} address={address} key={address.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AddressBook
