import { Listbox, Transition } from "@headlessui/react"
import { ChevronUpDown } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import { Fragment, useMemo } from "react"
import Radio from "@modules/common/components/radio"
import compareAddresses from "@lib/util/compare-addresses"
import { HttpTypes } from "@medusajs/types"

type AddressSelectProps = {
  addresses: HttpTypes.StoreCustomerAddress[]
  addressInput: HttpTypes.StoreCartAddress | null
  onSelect: (
    address: HttpTypes.StoreCartAddress | undefined,
    email?: string
  ) => void
}

const AddressSelect = ({
  addresses,
  addressInput,
  onSelect,
}: AddressSelectProps) => {
  const handleSelect = (id: string) => {
    const savedAddress = addresses.find((a) => a.id === id)
    if (savedAddress) {
      onSelect(savedAddress as HttpTypes.StoreCartAddress)
    }
  }

  const selectedAddress = useMemo(() => {
    return addresses.find((a) => compareAddresses(a, addressInput))
  }, [addresses, addressInput])

  return (
    <Listbox onChange={handleSelect} value={selectedAddress?.id}>
      <div className="relative">
        <Listbox.Button
          className="relative w-full flex justify-between items-center px-4 py-3 text-left bg-ink-black/80 text-bone-white cursor-pointer focus:outline-none border border-bone-white/20 hover:border-bone-white/50 text-xs sm:text-sm font-mono tracking-wider transition-colors"
          data-testid="shipping-address-select"
        >
          {({ open }) => (
            <>
              <span className="block truncate">
                {selectedAddress
                  ? `${selectedAddress.first_name} ${selectedAddress.last_name}, ${selectedAddress.address_1}`
                  : "CHOOSE A SAVED ADDRESS"}
              </span>
              <ChevronUpDown
                className={clx("transition-transform duration-200", {
                  "transform rotate-180": open,
                })}
              />
            </>
          )}
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options
            className="absolute z-20 w-full overflow-auto bg-ink-black border border-bone-white/20 border-t-0 max-h-60 focus:outline-none text-xs sm:text-sm text-bone-white shadow-2xl"
            data-testid="shipping-address-options"
          >
            {addresses.map((address) => {
              return (
                <Listbox.Option
                  key={address.id}
                  value={address.id}
                  className="cursor-pointer select-none relative pl-4 pr-6 hover:bg-bone-white/10 py-3.5 border-b border-bone-white/10 last:border-0"
                  data-testid="shipping-address-option"
                >
                  <div className="flex gap-3 items-start">
                    <Radio
                      checked={selectedAddress?.id === address.id}
                      data-testid="shipping-address-radio"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-left text-xs font-mono font-medium uppercase text-bone-white">
                        {address.first_name} {address.last_name}
                      </span>
                      {address.company && (
                        <span className="text-[11px] font-mono text-bone-white/60">
                          {address.company}
                        </span>
                      )}
                      <div className="flex flex-col text-left text-xs text-bone-white/70 font-light mt-1">
                        <span>
                          {address.address_1}
                          {address.address_2 && <span>, {address.address_2}</span>}
                        </span>
                        <span>
                          {address.postal_code}, {address.city}
                        </span>
                        <span className="uppercase text-[10px] font-mono text-bone-white/50 mt-0.5">
                          {address.country_code}
                        </span>
                      </div>
                    </div>
                  </div>
                </Listbox.Option>
              )
            })}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  )
}

export default AddressSelect
