import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <div className="flex flex-col gap-y-3">
      {/* Option Title & Selected Value */}
      <div className="flex items-center justify-between text-xs uppercase tracking-wider">
        <span className="text-[11px] font-mono tracking-widest text-bone-white/50">
          SELECT {title}
        </span>
        {current && (
          <span className="text-[11px] font-mono text-bone-white tracking-widest">
            CURRENT: [{current}]
          </span>
        )}
      </div>

      {/* Option Values Grid / Pills */}
      <div
        className="flex flex-wrap gap-2.5"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          const isSelected = v === current
          return (
            <button
              type="button"
              onClick={() => updateOption(option.id, v)}
              key={v}
              disabled={disabled}
              className={clx(
                "h-11 px-5 min-w-[50px] border text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center select-none",
                isSelected
                  ? "border-bone-white bg-bone-white !text-ink-black text-ink-black font-medium shadow-md"
                  : "border-bone-white/20 bg-ink-black text-bone-white/80 hover:border-bone-white hover:text-white",
                disabled && "opacity-30 cursor-not-allowed pointer-events-none"
              )}
              data-testid="option-button"
            >
              {v}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect
