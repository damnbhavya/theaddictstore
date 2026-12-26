import React from "react"
import { IconProps } from "types/icon"
import { HugeiconsIcon } from "@hugeicons/react"
import { UserIcon } from "@hugeicons/core-free-icons"

const User: React.FC<IconProps> = ({
  size = "16",
  color = "currentColor",
  ...attributes
}) => {
  return (
    <HugeiconsIcon
      icon={UserIcon}
      size={Number(size) || 16}
      color={color}
      {...(attributes as any)}
    />
  )
}

export default User
