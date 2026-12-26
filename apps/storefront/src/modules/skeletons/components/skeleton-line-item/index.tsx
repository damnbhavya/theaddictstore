const SkeletonLineItem = () => {
 return (
  <div className="py-4 grid grid-cols-[80px_1fr] sm:grid-cols-[80px_1fr_auto_auto_auto] gap-4 sm:gap-6 items-center border-b border-bone-white/10">
   <div className="w-20 h-24 bg-bone-white/10 animate-pulse" />
   <div className="flex flex-col gap-y-2">
    <div className="w-32 h-4 bg-bone-white/10 animate-pulse" />
    <div className="w-24 h-4 bg-bone-white/10 animate-pulse" />
   </div>
   <div className="hidden sm:flex w-32 justify-center">
    <div className="w-16 h-8 bg-bone-white/10 animate-pulse" />
   </div>
   <div className="hidden sm:flex w-24 justify-end">
    <div className="w-12 h-4 bg-bone-white/10 animate-pulse" />
   </div>
   <div className="hidden sm:flex w-24 justify-end">
    <div className="w-12 h-4 bg-bone-white/10 animate-pulse" />
   </div>
  </div>
 )
}

export default SkeletonLineItem
