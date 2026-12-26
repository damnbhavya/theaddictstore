import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"

const Back: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <HugeiconsIcon
      icon={ArrowLeft01Icon}
      size={Number(size) || 16}
      color={color}
      {...(attributes as any)}
    />
  )
}

export default Back
