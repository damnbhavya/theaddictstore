"use client"

import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import { useState, useEffect, useCallback, useMemo } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Cancel01Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons"
import PlaceholderImage from "@modules/common/icons/placeholder-image"
import { normalizeImageUrl, isLocalOrRelative } from "@lib/util/normalize-image-url"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
  thumbnail?: string | null
}

const ImageGallery = ({ images, thumbnail }: ImageGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  // Resolve gallery images, falling back to thumbnail if images array is empty
  const galleryImages = useMemo(() => {
    if (images && images.length > 0) {
      return images.map((img) => ({
        ...img,
        url: normalizeImageUrl(img.url),
      }))
    }
    if (thumbnail) {
      return [
        {
          id: "thumb",
          url: normalizeImageUrl(thumbnail),
        } as HttpTypes.StoreProductImage,
      ]
    }
    return []
  }, [images, thumbnail])

  const goTo = useCallback(
    (dir: "prev" | "next") => {
      setActiveIndex((prev) =>
        dir === "prev"
          ? prev === 0
            ? galleryImages.length - 1
            : prev - 1
          : prev === galleryImages.length - 1
          ? 0
          : prev + 1
      )
    },
    [galleryImages.length]
  )

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false)
      if (e.key === "ArrowLeft") goTo("prev")
      if (e.key === "ArrowRight") goTo("next")
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handler)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handler)
    }
  }, [lightboxOpen, goTo])

  if (!galleryImages.length) {
    return (
      <div className="w-full aspect-[3/4] bg-ink-black border border-bone-white/10 flex items-center justify-center">
        <span className="text-bone-white/40 text-xs font-mono uppercase tracking-widest">
          NO IMAGES AVAILABLE
        </span>
      </div>
    )
  }

  const currentImage = galleryImages[activeIndex] || galleryImages[0]
  const currentUrl = currentImage?.url
  const isCurrentFailed = currentUrl ? failedImages[currentUrl] : true

  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        {/* Main Image Frame */}
        <div
          className="group relative w-full aspect-[3/4] max-h-[82vh] bg-ink-black border border-bone-white/10 overflow-hidden cursor-zoom-in select-none"
          onClick={() => {
            if (!isCurrentFailed) {
              setLightboxOpen(true)
            }
          }}
        >
          {currentUrl && !isCurrentFailed ? (
            <Image
              src={currentUrl}
              alt={`Product image ${activeIndex + 1}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
              unoptimized={isLocalOrRelative(currentUrl)}
              onError={() => {
                setFailedImages((prev) => ({ ...prev, [currentUrl]: true }))
              }}
            />
          ) : (
            <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-ink-black/80">
              <PlaceholderImage size={40} />
            </div>
          )}

          {/* Expand Hint floating top-left */}
          {!isCurrentFailed && (
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-ink-black/80 backdrop-blur-md border border-bone-white/20 text-bone-white text-[10px] font-mono tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity uppercase pointer-events-none">
              <HugeiconsIcon icon={ViewIcon} size={14} />
              <span>EXPAND VIEW</span>
            </div>
          )}

          {/* Navigation Arrows inside Main Image */}
          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goTo("prev")
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-ink-black/80 backdrop-blur-md border border-bone-white/20 flex items-center justify-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-all cursor-pointer z-10 opacity-80 hover:opacity-100"
                aria-label="Previous image"
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={18} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goTo("next")
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-ink-black/80 backdrop-blur-md border border-bone-white/20 flex items-center justify-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-all cursor-pointer z-10 opacity-80 hover:opacity-100"
                aria-label="Next image"
              >
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
              </button>
            </>
          )}

          {/* Image Counter floating bottom-right */}
          {galleryImages.length > 1 && (
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-ink-black/80 backdrop-blur-md border border-bone-white/20 text-bone-white text-[11px] font-mono tracking-widest uppercase">
              {String(activeIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}
            </div>
          )}
        </div>

        {/* Thumbnail Strip */}
        {galleryImages.length > 1 && (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 pt-1">
            {galleryImages.map((image, index) => {
              const isSelected = index === activeIndex
              const isThumbFailed = image.url ? failedImages[image.url] : true

              return (
                <button
                  key={image.id || index}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-20 aspect-[3/4] shrink-0 border overflow-hidden transition-all duration-200 cursor-pointer bg-ink-black ${
                    isSelected
                      ? "border-bone-white opacity-100 ring-1 ring-bone-white"
                      : "border-bone-white/20 opacity-40 hover:opacity-90 hover:border-bone-white/50"
                  }`}
                  aria-label={`Select image ${index + 1}`}
                >
                  {image.url && !isThumbFailed ? (
                    <Image
                      src={image.url}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                      unoptimized={isLocalOrRelative(image.url)}
                      onError={() => {
                        if (image.url) {
                          setFailedImages((prev) => ({ ...prev, [image.url]: true }))
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-ink-black/80">
                      <PlaceholderImage size={16} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* ─── Lightbox Modal Overlay ─── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-ink-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Close Button top-right */}
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 z-20 w-12 h-12 bg-ink-black/80 border border-bone-white/20 flex items-center justify-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={22} />
          </button>

          {/* High-Res Image Container */}
          <div
            className="relative w-full h-full max-w-6xl max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {currentUrl && !isCurrentFailed && (
              <Image
                src={currentUrl}
                alt={`Product image ${activeIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
                unoptimized={isLocalOrRelative(currentUrl)}
              />
            )}
          </div>

          {/* Lightbox Navigation */}
          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goTo("prev")
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-ink-black/80 border border-bone-white/20 flex items-center justify-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-colors cursor-pointer z-10"
                aria-label="Previous image"
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={24} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goTo("next")
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-ink-black/80 border border-bone-white/20 flex items-center justify-center text-bone-white hover:bg-bone-white hover:text-ink-black transition-colors cursor-pointer z-10"
                aria-label="Next image"
              >
                <HugeiconsIcon icon={ArrowRight02Icon} size={24} />
              </button>
            </>
          )}

          {/* Lightbox Counter bottom center */}
          {galleryImages.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-ink-black/80 border border-bone-white/20 text-bone-white text-xs font-mono tracking-widest uppercase">
              {String(activeIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default ImageGallery
