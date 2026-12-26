"use client"

import { clx } from "@medusajs/ui"
import Image from "next/image"
import React, { useState } from "react"
import PlaceholderImage from "@modules/common/icons/placeholder-image"
import { normalizeImageUrl, isLocalOrRelative } from "@lib/util/normalize-image-url"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: any[] | null
  size?: "small" | "medium" | "large" | "full" | "square" | "3:4"
  isFeatured?: boolean
  className?: string
  "data-testid"?: string
}

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured,
  className,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url

  return (
    <div
      className={clx(
        "relative w-full overflow-hidden bg-ink-black border border-bone-white/10 group/thumbnail",
        className,
        {
          "aspect-[11/14]": isFeatured,
          "aspect-[9/16]": !isFeatured && size !== "square" && size !== "3:4",
          "aspect-[1/1]": size === "square",
          "aspect-[3/4]": size === "3:4",
          "w-[180px]": size === "small",
          "w-[290px]": size === "medium",
          "w-[440px]": size === "large",
          "w-full": size === "full" || size === "square" || size === "3:4",
        }
      )}
      data-testid={dataTestid}
    >
      {images && images.length > 1 ? (
        <div
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((img, idx) => (
            <div key={img.id || idx} className="relative w-full h-full shrink-0 snap-start">
              <ImageOrPlaceholder image={img.url} size={size} />
            </div>
          ))}
        </div>
      ) : (
        <ImageOrPlaceholder image={initialImage} size={size} />
      )}
    </div>
  )
}

const ImageOrPlaceholder = ({
  image,
  size,
}: Pick<ThumbnailProps, "size"> & { image?: string | null }) => {
  const [hasError, setHasError] = useState(false)
  const normalizedSrc = normalizeImageUrl(image)

  if (!normalizedSrc || hasError) {
    return (
      <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-ink-black/60">
        <PlaceholderImage size={size === "small" ? 16 : 24} />
      </div>
    )
  }

  return (
    <Image
      src={normalizedSrc}
      alt="Thumbnail"
      className="absolute inset-0 object-cover object-center"
      draggable={false}
      quality={75}
      sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
      fill
      unoptimized={isLocalOrRelative(normalizedSrc)}
      onError={() => setHasError(true)}
    />
  )
}

export default Thumbnail
