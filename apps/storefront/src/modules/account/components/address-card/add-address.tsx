"use client"

import { useEffect, useState, useActionState } from "react"
import CountrySelect from "@modules/checkout/components/country-select"
import Input from "@modules/common/components/input"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { HttpTypes } from "@medusajs/types"
import { addCustomerAddress } from "@lib/data/customer"

const AddAddress = ({
 region,
 addresses,
 onClose,
}: {
 region: HttpTypes.StoreRegion
 addresses: HttpTypes.StoreCustomerAddress[]
 onClose: () => void
}) => {
 const [postalCode, setPostalCode] = useState("")
 const [city, setCity] = useState("")
 const [province, setProvince] = useState("")
 const [isLocationAutoFilled, setIsLocationAutoFilled] = useState(false)

 const [formState, formAction] = useActionState(addCustomerAddress, {
  isDefaultShipping: addresses.length === 0,
  success: false,
  error: null,
 })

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

 useEffect(() => {
  if (formState.success) {
   onClose()
  }
 }, [formState, onClose])

 return (
  <form action={formAction}>
   <div className="flex flex-col gap-y-4">
    <div className="grid grid-cols-2 gap-x-4">
     <Input
      label="First name"
      name="first_name"
      required
      autoComplete="given-name"
      data-testid="first-name-input"
     />
     <Input
      label="Last name"
      name="last_name"
      required
      autoComplete="family-name"
      data-testid="last-name-input"
     />
    </div>
    <Input
     label="Company"
     name="company"
     autoComplete="organization"
     data-testid="company-input"
    />
    <Input
     label="Address"
     name="address_1"
     required
     autoComplete="address-line1"
     data-testid="address-1-input"
    />
    <Input
     label="Apartment, suite, etc."
     name="address_2"
     autoComplete="address-line2"
     data-testid="address-2-input"
    />
    <div className="grid grid-cols-[144px_1fr] gap-x-4">
     <Input
      label="Postal code"
      name="postal_code"
      required
      autoComplete="postal-code"
      data-testid="postal-code-input"
      value={postalCode}
      onChange={handlePostalCodeChange}
     />
     <Input
      label="City"
      name="city"
      required
      autoComplete="locality"
      data-testid="city-input"
      value={city}
      onChange={(e) => {
       setCity(e.target.value)
       setIsLocationAutoFilled(false)
      }}
      disabled={isLocationAutoFilled}
     />
    </div>
    <Input
     label="Province / State"
     name="province"
     autoComplete="address-level1"
     data-testid="state-input"
     value={province}
     onChange={(e) => {
      setProvince(e.target.value)
      setIsLocationAutoFilled(false)
     }}
     disabled={isLocationAutoFilled}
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
     data-testid="phone-input"
    />
   </div>
   {formState.error && (
    <div
     className="text-red-400 text-xs font-mono py-2"
     data-testid="address-error"
    >
     {formState.error}
    </div>
   )}
   <div className="flex gap-4 mt-6">
    <SubmitButton 
     data-testid="save-button"
     className="text-xs font-mono uppercase tracking-wider text-ink-black bg-bone-white border border-bone-white hover:bg-ink-black hover:text-bone-white transition-all px-6 h-10 rounded-none"
    >
     Save Address
    </SubmitButton>
    
    {addresses.length > 0 && (
     <button
      type="button"
      onClick={onClose}
      className="text-xs font-mono uppercase tracking-wider text-bone-white/70 hover:text-bone-white border border-bone-white/20 hover:border-bone-white transition-all px-6 h-10 rounded-none"
     >
      Cancel
     </button>
    )}
   </div>
  </form>
 )
}

export default AddAddress

