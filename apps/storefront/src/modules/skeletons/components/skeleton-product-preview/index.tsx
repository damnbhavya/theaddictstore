import { Container } from "@medusajs/ui"

const SkeletonProductPreview = () => {
 return (
  <div className="animate-pulse flex flex-col gap-3">
   {/* Thumbnail skeleton */}
   <div className="aspect-[3/4] w-full bg-ink-black border border-bone-white/10" />
   
   {/* Text block skeleton */}
   <div className="flex flex-col gap-1 mt-2 px-1">
    {/* Title */}
    <div className="w-3/4 h-5 md:h-6 bg-bone-white/10 rounded"></div>
    {/* Category */}
    <div className="w-1/2 h-4 md:h-5 bg-bone-white/10 rounded mt-1"></div>
    {/* Price */}
    <div className="w-1/3 h-5 md:h-6 bg-bone-white/10 rounded mt-1"></div>
   </div>
  </div>
 )
}

export default SkeletonProductPreview
