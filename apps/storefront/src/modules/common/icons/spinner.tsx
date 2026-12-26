import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { Loading03Icon } from "@hugeicons/core-free-icons"

const Spinner: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <div className="inline-flex animate-spin">
      <HugeiconsIcon
        icon={Loading03Icon}
        size={Number(size) || 16}
        color={color}
        {...(attributes as any)}
      />
    </div>
  )
}

export default Spinner
