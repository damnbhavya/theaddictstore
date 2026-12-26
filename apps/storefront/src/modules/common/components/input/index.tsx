import { Label, clx } from "@medusajs/ui"
import React, { useEffect, useImperativeHandle, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"

type InputProps = Omit<
 Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
 "placeholder"
> & {
 label: string
 errors?: Record<string, unknown>
 touched?: Record<string, unknown>
 name: string
 topLabel?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
 ({ type, name, label, touched, required, topLabel, className, ...props }, ref) => {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [inputType, setInputType] = useState(type)

  useEffect(() => {
   if (type === "password" && showPassword) {
    setInputType("text")
   }

   if (type === "password" && !showPassword) {
    setInputType("password")
   }
  }, [type, showPassword])

  useImperativeHandle(ref, () => inputRef.current!)

  return (
   <div className="flex flex-col w-full">
    {topLabel && (
     <Label className="mb-2 text-xs font-mono tracking-widest text-bone-white/60 uppercase">{topLabel}</Label>
    )}
    <div className="flex relative w-full">
     <input
      type={inputType}
      name={name}
      placeholder={label + (required ? " *" : "")}
      required={required}
      className={clx(
       "block w-full h-12 px-4 bg-ink-black/40 text-bone-white border border-bone-white/15 rounded-none appearance-none focus:outline-none focus:ring-0 focus:border-bone-white hover:border-bone-white/40 transition-colors placeholder:text-bone-white/35 text-xs sm:text-sm font-light tracking-wide",
       props.disabled && "opacity-50 cursor-not-allowed hover:border-bone-white/15",
       className
      )}
      {...props}
      ref={inputRef}
     />
     {type === "password" && (
      <button
       type="button"
       onClick={() => setShowPassword(!showPassword)}
       className="text-bone-white/40 px-4 focus:outline-none transition-colors outline-none hover:text-bone-white absolute right-0 top-0 h-full flex items-center"
       aria-label={showPassword ? "Hide password" : "Show password"}
      >
       <HugeiconsIcon icon={showPassword ? ViewOffSlashIcon : ViewIcon} size={18} />
      </button>
     )}
    </div>
   </div>
  )
 }
)

Input.displayName = "Input"

export default Input
