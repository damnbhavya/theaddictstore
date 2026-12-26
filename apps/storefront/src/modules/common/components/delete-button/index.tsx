import { deleteLineItem } from "@lib/data/cart"
import { HugeiconsIcon } from "@hugeicons/react"
import { Delete02Icon, Loading03Icon } from "@hugeicons/core-free-icons"
import { clx } from "@medusajs/ui"
import { useState } from "react"
import { useRouter } from "next/navigation"

const DeleteButton = ({
  id,
  children,
  className,
}: {
  id: string
  children?: React.ReactNode
  className?: string
}) => {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async (id: string) => {
    setIsDeleting(true)
    try {
      await deleteLineItem(id)
      router.refresh()
    } catch (err) {
      setIsDeleting(false)
    }
  }

  return (
    <div
      className={clx(
        "flex items-center justify-between text-small-regular",
        className
      )}
    >
      <button
        className="flex items-center gap-x-1 text-bone-white/60 hover:text-bone-white cursor-pointer uppercase text-xs font-normal"
        onClick={() => handleDelete(id)}
      >
        {isDeleting ? (
          <HugeiconsIcon icon={Loading03Icon} size={16} className="animate-spin" />
        ) : (
          <HugeiconsIcon icon={Delete02Icon} size={16} />
        )}
        <span>{children}</span>
      </button>
    </div>
  )
}

export default DeleteButton
