"use client"

import React, { useState, useMemo } from "react"
import { HttpTypes } from "@medusajs/types"
import Input from "@modules/common/components/input"
import NativeSelect from "@modules/common/components/native-select"
import { updateCustomer, addCustomerAddress, updateCustomerAddress } from "@lib/data/customer"

type ProfileFormProps = {
 customer: HttpTypes.StoreCustomer
 regions: HttpTypes.StoreRegion[]
}

const ProfileForm: React.FC<ProfileFormProps> = ({ customer, regions }) => {
 const [isEditMode, setIsEditMode] = useState(false)
 const [isSubmitting, setIsSubmitting] = useState(false)
 const [error, setError] = useState<string | null>(null)

 const regionOptions = useMemo(() => {
  return (
   regions
    ?.map((region) => {
     return region.countries?.map((country) => ({
      value: country.iso_2,
      label: country.display_name,
     }))
    })
    .flat() || []
  )
 }, [regions])

 const billingAddress = customer.addresses?.find(
  (addr) => addr.is_default_billing
 )

 const handleUpdate = async (formData: FormData) => {
  setIsSubmitting(true)
  setError(null)

  const first_name = formData.get("first_name") as string
  const last_name = formData.get("last_name") as string
  const phone = formData.get("phone") as string

  try {
   // 1. Update Core Profile
   await updateCustomer({
    first_name,
    last_name,
    phone,
   })

   // 2. Update or Add Billing Address
   const address_1 = formData.get("address_1") as string
   if (address_1) { // If they provided address info, attempt update
    const addressData = new FormData()
    addressData.append("first_name", formData.get("billing_first_name") || first_name)
    addressData.append("last_name", formData.get("billing_last_name") || last_name)
    addressData.append("company", formData.get("company") as string)
    addressData.append("address_1", address_1)
    addressData.append("address_2", formData.get("address_2") as string)
    addressData.append("city", formData.get("city") as string)
    addressData.append("postal_code", formData.get("postal_code") as string)
    addressData.append("province", formData.get("province") as string)
    addressData.append("country_code", formData.get("country_code") as string)
    addressData.append("phone", phone)

    if (billingAddress?.id) {
     addressData.append("addressId", billingAddress.id)
     await updateCustomerAddress({ addressId: billingAddress.id }, addressData)
    } else {
     await addCustomerAddress({ isDefaultBilling: true, isDefaultShipping: false }, addressData)
    }
   }
   
   setIsEditMode(false)
  } catch (err: any) {
   setError(err.toString())
  } finally {
   setIsSubmitting(false)
  }
 }

 const countryLabel = useMemo(() => {
  if (!billingAddress?.country_code) return ""
  return (
   regionOptions?.find(
    (country) => country?.value === billingAddress.country_code
   )?.label || billingAddress.country_code?.toUpperCase()
  )
 }, [billingAddress, regionOptions])

 return (
  <div className="w-full flex flex-col relative">
   <div className="flex justify-between items-center mb-8 border-b border-bone-white/10 pb-4">
    <h2 className="text-2xl font-light text-bone-white">Profile Details</h2>
    {!isEditMode && (
     <button
      onClick={() => setIsEditMode(true)}
      className="text-sm font-medium font-normal text-ink-black bg-bone-white border border-bone-white hover:bg-ink-black hover:text-bone-white transition-colors px-6 py-2"
     >
      Edit Profile
     </button>
    )}
   </div>

   {error && (
    <div className="mb-4 text-red-500 text-sm">{error}</div>
   )}

   {!isEditMode ? (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
     <div className="flex flex-col gap-y-4">
      <div>
       <span className="text-bone-white/50 block mb-1">Name</span>
       <span className="font-medium text-bone-white">{customer.first_name} {customer.last_name}</span>
      </div>
      <div>
       <span className="text-bone-white/50 block mb-1">Email</span>
       <span className="font-medium text-bone-white">{customer.email}</span>
      </div>
      <div>
       <span className="text-bone-white/50 block mb-1">Phone</span>
       <span className="font-medium text-bone-white">{customer.phone || "-"}</span>
      </div>
      <div>
       <span className="text-bone-white/50 block mb-1">Password</span>
       <span className="font-medium text-bone-white">********</span>
      </div>
     </div>
     
     <div className="flex flex-col gap-y-4">
      <div>
       <span className="text-bone-white/50 block mb-1">Billing Address</span>
       {billingAddress ? (
        <div className="flex flex-col font-medium text-bone-white">
         <span>{billingAddress.first_name} {billingAddress.last_name}</span>
         {billingAddress.company && <span>{billingAddress.company}</span>}
         <span>
          {billingAddress.address_1}
          {billingAddress.address_2 ? `, ${billingAddress.address_2}` : ""}
         </span>
         <span>
          {billingAddress.postal_code}, {billingAddress.city}
         </span>
         <span>{countryLabel}</span>
        </div>
       ) : (
        <span className="font-medium text-bone-white">No billing address saved</span>
       )}
      </div>
     </div>
    </div>
   ) : (
    <form action={handleUpdate} className="flex flex-col gap-y-8">
     {/* General Info */}
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="First Name" name="first_name" defaultValue={customer.first_name || ""} required />
      <Input label="Last Name" name="last_name" defaultValue={customer.last_name || ""} required />
      <Input label="Phone" name="phone" defaultValue={customer.phone || ""} />
      <Input label="Email (Read-only)" name="email" defaultValue={customer.email || ""} disabled />
     </div>
     
     {/* Billing Address Info */}
     <div className="pt-6 border-t border-bone-white/10">
      <h3 className="text-lg font-light text-bone-white mb-4">Billing Address</h3>
      <div className="grid grid-cols-1 gap-y-4">
       <div className="grid grid-cols-2 gap-x-4">
        <Input label="First name" name="billing_first_name" defaultValue={billingAddress?.first_name || customer.first_name || ""} />
        <Input label="Last name" name="billing_last_name" defaultValue={billingAddress?.last_name || customer.last_name || ""} />
       </div>
       <Input label="Company" name="company" defaultValue={billingAddress?.company || ""} />
       <Input label="Address" name="address_1" defaultValue={billingAddress?.address_1 || ""} />
       <Input label="Apartment, suite, etc." name="address_2" defaultValue={billingAddress?.address_2 || ""} />
       <div className="grid grid-cols-[144px_1fr] gap-x-4">
        <Input label="Postal code" name="postal_code" defaultValue={billingAddress?.postal_code || ""} />
        <Input label="City" name="city" defaultValue={billingAddress?.city || ""} />
       </div>
       <Input label="Province" name="province" defaultValue={billingAddress?.province || ""} />
       <input type="hidden" name="country_code" value="in" />
       <Input
        label="Country"
        name="_country"
        value="India"
        disabled
       />
      </div>
     </div>

     <div className="flex items-center gap-x-4 mt-4">
      <button
       type="submit"
       disabled={isSubmitting}
       className="text-sm font-medium font-normal text-ink-black bg-bone-white border border-bone-white hover:bg-ink-black hover:text-bone-white transition-colors px-6 py-3 min-w-[120px] disabled:opacity-50"
      >
       {isSubmitting ? "Saving..." : "Save Changes"}
      </button>
      <button
       type="button"
       onClick={() => setIsEditMode(false)}
       disabled={isSubmitting}
       className="text-sm font-medium font-normal text-bone-white hover:text-bone-white transition-colors px-6 py-3"
      >
       Cancel
      </button>
     </div>
    </form>
   )}
  </div>
 )
}

export default ProfileForm

