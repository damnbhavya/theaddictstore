"use client"

import { IconBadge, clx } from "@medusajs/ui"
import {
 SelectHTMLAttributes,
 forwardRef,
 useEffect,
 useImperativeHandle,
 useRef,
 useState,
} from "react"

import ChevronDown from "@modules/common/icons/chevron-down"

type NativeSelectProps = {
 placeholder?: string
 errors?: Record<string, unknown>
 touched?: Record<string, unknown>
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">

const CartItemSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
 ({ placeholder = "Select...", className, children, ...props }, ref) => {
  const innerRef = useRef<HTMLSelectElement>(null)
  const [isPlaceholder, setIsPlaceholder] = useState(false)

  useImperativeHandle<HTMLSelectElement | null, HTMLSelectElement | null>(
   ref,
   () => innerRef.current
  )

  useEffect(() => {
   if (innerRef.current && innerRef.current.value === "") {
    setIsPlaceholder(true)
   } else {
    setIsPlaceholder(false)
   }
  }, [innerRef.current?.value])

  return (
   <div
    className={clx(
     "relative flex items-center border border-bone-white text-bone-white bg-ink-black group h-10 w-16 transition-colors hover:bg-bone-white hover:text-ink-black",
     className,
     {
      "text-bone-white/50": isPlaceholder,
     }
    )}
   >
    <select
     ref={innerRef}
     {...props}
     className="appearance-none bg-transparent border-none px-3 w-full h-full outline-none cursor-pointer z-10"
    >
     <option disabled value="">
      {placeholder}
     </option>
     {children}
    </select>
    <span className="absolute right-2 pointer-events-none group-hover:text-ink-black flex items-center justify-center">
     <ChevronDown />
    </span>
   </div>
  )
 }
)

CartItemSelect.displayName = "CartItemSelect"

export default CartItemSelect
