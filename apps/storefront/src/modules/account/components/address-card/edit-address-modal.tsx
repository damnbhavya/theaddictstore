"use client"

import React, { useEffect, useState, useActionState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Edit02Icon, Delete02Icon, Location01Icon } from "@hugeicons/core-free-icons"
import { Button, Heading, Text, clx } from "@medusajs/ui"

import useToggleState from "@lib/hooks/use-toggle-state"
import Input from "@modules/common/components/input"
import Modal from "@modules/common/components/modal"
import Spinner from "@modules/common/icons/spinner"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { HttpTypes } from "@medusajs/types"
import {
  deleteCustomerAddress,
  updateCustomerAddress,
} from "@lib/data/customer"

type EditAddressProps = {
  region: HttpTypes.StoreRegion
  address: HttpTypes.StoreCustomerAddress
  isActive?: boolean
}

const EditAddress: React.FC<EditAddressProps> = ({
  region,
  address,
  isActive = false,
}) => {
  const [removing, setRemoving] = useState(false)
  const [successState, setSuccessState] = useState(false)
  const { state, open, close: closeModal } = useToggleState(false)

  const [postalCode, setPostalCode] = useState(address.postal_code || "")
  const [city, setCity] = useState(address.city || "")
  const [province, setProvince] = useState(address.province || "")
  const [isLocationAutoFilled, setIsLocationAutoFilled] = useState(false)

  const handlePostalCodeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setPostalCode(val)

    if (val.length === 6 && /^\d+$/.test(val)) {
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${val}`)
        const data = await res.json()
        if (data && data[0] && data[0].Status === "Success") {
          const postOffice = data[0].PostOffice[0]
          setCity(postOffice.District)
          setProvince(postOffice.State)
          setIsLocationAutoFilled(true)
        } else {
          setIsLocationAutoFilled(false)
        }
      } catch (err) {
        console.error("Failed to fetch pincode details", err)
        setIsLocationAutoFilled(false)
      }
    } else {
      setIsLocationAutoFilled(false)
    }
  }

  const [formState, formAction] = useActionState(updateCustomerAddress, {
    success: false,
    error: null,
    addressId: address.id,
  })

  const close = () => {
    setSuccessState(false)
    closeModal()
  }

  useEffect(() => {
    if (successState) {
      close()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successState])

  useEffect(() => {
    if (formState.success) {
      setSuccessState(true)
    }
  }, [formState])

  const removeAddress = async () => {
    setRemoving(true)
    await deleteCustomerAddress(address.id)
    setRemoving(false)
  }

  return (
    <>
      <div
        className={clx(
          "border border-bone-white/10 bg-ink-black/40 p-5 min-h-[220px] h-full w-full flex flex-col justify-between transition-colors rounded-none hover:border-bone-white/20",
          {
            "border-bone-white": isActive,
          }
        )}
        data-testid="address-container"
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] font-mono tracking-widest text-bone-white/40 uppercase">
              DESTINATION
            </span>
            {address.is_default_shipping && (
              <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 bg-bone-white/10 text-bone-white border border-bone-white/10">
                DEFAULT
              </span>
            )}
          </div>
          <Heading
            className="text-left text-base font-medium text-bone-white"
            data-testid="address-name"
          >
            {address.first_name} {address.last_name}
          </Heading>
          {address.company && (
            <Text
              className="text-xs text-bone-white/70 font-mono mt-0.5"
              data-testid="address-company"
            >
              {address.company}
            </Text>
          )}
          <div className="flex flex-col text-left text-xs sm:text-sm text-bone-white/70 font-light mt-3 leading-relaxed">
            <span data-testid="address-address">
              {address.address_1}
              {address.address_2 && <span>, {address.address_2}</span>}
            </span>
            <span data-testid="address-postal-city">
              {address.postal_code}, {address.city}
            </span>
            <span data-testid="address-province-country" className="uppercase font-mono text-[11px] text-bone-white/50 mt-1">
              {address.province && `${address.province}, `}
              {address.country_code?.toUpperCase()}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-x-4 pt-4 mt-4 border-t border-bone-white/5">
          <button
            className="text-xs font-mono uppercase tracking-wider text-bone-white/70 flex items-center gap-x-1.5 hover:text-bone-white transition-colors"
            onClick={open}
            data-testid="address-edit-button"
          >
            <HugeiconsIcon icon={Edit02Icon} size={14} />
            <span>EDIT</span>
          </button>
          <button
            className="text-xs font-mono uppercase tracking-wider text-red-400/80 flex items-center gap-x-1.5 hover:text-red-300 transition-colors"
            onClick={removeAddress}
            disabled={removing}
            data-testid="address-delete-button"
          >
            {removing ? <Spinner /> : <HugeiconsIcon icon={Delete02Icon} size={14} />}
            <span>REMOVE</span>
          </button>
        </div>
      </div>

      <Modal isOpen={state} close={close} data-testid="edit-address-modal">
        <Modal.Title>
          <Heading className="mb-2 uppercase tracking-wide text-base font-medium text-bone-white">
            Edit Shipping Address
          </Heading>
        </Modal.Title>
        <form action={formAction}>
          <input type="hidden" name="addressId" value={address.id} />
          <Modal.Body>
            <div className="grid grid-cols-1 gap-y-3 w-full">
              <div className="grid grid-cols-2 gap-x-2">
                <Input
                  label="First name"
                  name="first_name"
                  required
                  autoComplete="given-name"
                  defaultValue={address.first_name || undefined}
                  data-testid="first-name-input"
                />
                <Input
                  label="Last name"
                  name="last_name"
                  required
                  autoComplete="family-name"
                  defaultValue={address.last_name || undefined}
                  data-testid="last-name-input"
                />
              </div>
              <Input
                label="Company"
                name="company"
                autoComplete="organization"
                defaultValue={address.company || undefined}
                data-testid="company-input"
              />
              <Input
                label="Address"
                name="address_1"
                required
                autoComplete="address-line1"
                defaultValue={address.address_1 || undefined}
                data-testid="address-1-input"
              />
              <Input
                label="Apartment, suite, etc."
                name="address_2"
                autoComplete="address-line2"
                defaultValue={address.address_2 || undefined}
                data-testid="address-2-input"
              />
              <div className="grid grid-cols-[144px_1fr] gap-x-2">
                <Input
                  label="Postal code"
                  name="postal_code"
                  required
                  autoComplete="postal-code"
                  value={postalCode}
                  onChange={handlePostalCodeChange}
                  data-testid="postal-code-input"
                />
                <Input
                  label="City"
                  name="city"
                  required
                  autoComplete="locality"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value)
                    setIsLocationAutoFilled(false)
                  }}
                  disabled={isLocationAutoFilled}
                  data-testid="city-input"
                />
              </div>
              <Input
                label="Province / State"
                name="province"
                autoComplete="address-level1"
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value)
                  setIsLocationAutoFilled(false)
                }}
                disabled={isLocationAutoFilled}
                data-testid="state-input"
              />
              <input type="hidden" name="country_code" value="in" />
              <Input
                label="Country"
                name="_country"
                value="India"
                disabled
              />
              <Input
                label="Phone"
                name="phone"
                autoComplete="phone"
                defaultValue={address.phone || undefined}
                data-testid="phone-input"
              />
            </div>
            {formState.error && (
              <div className="text-red-400 text-xs font-mono py-2" data-testid="address-error">
                {formState.error}
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <div className="flex gap-3 mt-6">
              <Button
                type="reset"
                variant="secondary"
                onClick={close}
                className="h-10 rounded-none bg-transparent text-bone-white border-bone-white/20 hover:bg-bone-white/10 font-mono text-xs uppercase tracking-wider"
                data-testid="cancel-button"
              >
                Cancel
              </Button>
              <SubmitButton
                data-testid="save-button"
                className="rounded-none bg-bone-white text-ink-black border border-bone-white hover:bg-ink-black hover:text-bone-white font-mono text-xs uppercase tracking-wider h-10 px-6"
              >
                Save
              </SubmitButton>
            </div>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  )
}

export default EditAddress
