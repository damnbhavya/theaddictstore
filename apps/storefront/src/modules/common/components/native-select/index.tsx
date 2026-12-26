import { ChevronUpDown } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import {
 SelectHTMLAttributes,
 forwardRef,
 useEffect,
 useImperativeHandle,
 useRef,
 useState,
} from "react"

export type NativeSelectProps = {
 placeholder?: string
 errors?: Record<string, unknown>
 touched?: Record<string, unknown>
} & SelectHTMLAttributes<HTMLSelectElement>

const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
 (
  { placeholder = "Select...", defaultValue, className, children, ...props },
  ref
 ) => {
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
   <div>
    <div
     onFocus={() => innerRef.current?.focus()}
     onBlur={() => innerRef.current?.blur()}
     className={clx(
      "relative flex items-center text-sm font-medium font-normal border border-bone-white/20 bg-transparent text-bone-white hover:border-bone-white/50 transition-colors",
      className,
      {
       "text-bone-white/50": isPlaceholder,
      }
     )}
    >
     <select
      ref={innerRef}
      defaultValue={defaultValue}
      {...props}
      className="appearance-none flex-1 bg-ink-black text-bone-white border-none px-4 py-3 transition-colors duration-150 outline-none"
     >
      <option disabled value="" className="text-bone-white/50">
       {placeholder}
      </option>
      {children}
     </select>
     <span className="absolute right-4 inset-y-0 flex items-center pointer-events-none ">
      <ChevronUpDown />
     </span>
    </div>
   </div>
  )
 }
)

NativeSelect.displayName = "NativeSelect"

export default NativeSelect
