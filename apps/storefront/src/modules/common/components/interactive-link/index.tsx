import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import LocalizedClientLink from "../localized-client-link"

type InteractiveLinkProps = {
  href: string
  children?: React.ReactNode
  onClick?: () => void
}

const InteractiveLink = ({
  href,
  children,
  onClick,
  ...props
}: InteractiveLinkProps) => {
  return (
    <LocalizedClientLink
      className="inline-flex items-center gap-2 text-xs sm:text-sm font-normal uppercase tracking-wider text-bone-white hover:text-white transition-colors group cursor-pointer"
      href={href}
      onClick={onClick}
      {...props}
    >
      <span className="!text-white text-white" style={{ color: "#FFFFFF" }}>{children}</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={16}
        className="text-bone-white transition-transform duration-300 group-hover:translate-x-1"
      />
    </LocalizedClientLink>
  )
}

export default InteractiveLink
