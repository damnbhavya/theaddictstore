import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { ViewOffSlashIcon } from "@hugeicons/core-free-icons"

const EyeOff: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <HugeiconsIcon
      icon={ViewOffSlashIcon}
      size={Number(size) || 16}
      color={color}
      {...(attributes as any)}
    />
  )
}

export default EyeOff
