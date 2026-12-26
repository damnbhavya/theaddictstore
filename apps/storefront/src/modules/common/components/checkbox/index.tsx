import React from "react"
import { Check } from "@medusajs/icons"

type CheckboxProps = {
 checked?: boolean
 onChange?: () => void
 label: string
 name?: string
 'data-testid'?: string
}

const CheckboxWithLabel: React.FC<CheckboxProps> = ({
 checked = true,
 onChange,
 label,
 name,
 'data-testid': dataTestId
}) => {
 return (
  <div className="flex items-center space-x-3 cursor-pointer group" onClick={onChange}>
   <button
    className={`w-6 h-6 border flex items-center justify-center transition-colors ${
     checked ? "bg-bone-white border-bone-white text-ink-black" : "bg-transparent border-bone-white/50 text-transparent group-hover:border-bone-white"
    }`}
    id="checkbox"
    role="checkbox"
    type="button"
    aria-checked={checked}
    name={name}
    data-testid={dataTestId}
   >
    <Check />
   </button>
   <label
    htmlFor="checkbox"
    className="text-sm font-normal text-bone-white cursor-pointer select-none"
   >
    {label}
   </label>
  </div>
 )
}

export default CheckboxWithLabel
