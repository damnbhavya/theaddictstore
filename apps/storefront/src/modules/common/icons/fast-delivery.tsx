import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { DeliveryTruck01Icon } from "@hugeicons/core-free-icons"

const FastDelivery: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <HugeiconsIcon
      icon={DeliveryTruck01Icon}
      size={Number(size) || 16}
      color={color}
      {...(attributes as any)}
    />
  )
}

export default FastDelivery
