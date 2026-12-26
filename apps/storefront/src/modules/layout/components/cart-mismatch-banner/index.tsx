"use client"

import { transferCart } from "@lib/data/customer"
import { ExclamationCircleSolid } from "@medusajs/icons"
import { StoreCart, StoreCustomer } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import { useState } from "react"

function CartMismatchBanner(props: {
 customer: StoreCustomer
 cart: StoreCart
}) {
 const { customer, cart } = props
 if (!customer || !!cart.customer_id) {
  return
 }

 return (
  <div className="flex items-center justify-center p-4 text-center bg-bone-white text-sm text-ink-black font-medium mt-20 lg:mt-[60px]">
   <div className="flex flex-col small:flex-row gap-2 items-center">
    <span className="flex items-center gap-2 font-normal">
     <ExclamationCircleSolid className="inline text-ink-black" />
     Something went wrong when we tried to transfer your cart
    </span>
   </div>
  </div>
 )
}

export default CartMismatchBanner
