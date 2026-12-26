import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { RepeatIcon } from "@hugeicons/core-free-icons"

const Refresh: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <HugeiconsIcon
      icon={RepeatIcon}
      size={Number(size) || 16}
      color={color}
      {...(attributes as any)}
    />
  )
}

export default Refresh
