import repeat from "@lib/util/repeat"
import SkeletonCartItem from "@modules/skeletons/components/skeleton-cart-item"
import SkeletonCodeForm from "@modules/skeletons/components/skeleton-code-form"
import SkeletonOrderSummary from "@modules/skeletons/components/skeleton-order-summary"

const SkeletonCartPage = () => {
 return (
  <div className="bg-ink-black min-h-screen pt-28 md:pt-36 pb-12">
   <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 md:px-12">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-24">
     <div className="flex flex-col bg-ink-black border border-bone-white/10 p-6 sm:p-8 gap-y-6">
      <div className="flex items-start justify-between">
       <div className="flex flex-col gap-y-2">
        <div className="w-60 h-8 bg-bone-white/10 animate-pulse" />
        <div className="w-48 h-6 bg-bone-white/10 animate-pulse" />
       </div>
       <div>
        <div className="w-14 h-8 bg-bone-white/10 animate-pulse" />
       </div>
      </div>
      <div>
       <div className="pb-3 flex items-center">
        <div className="w-20 h-12 bg-bone-white/10 animate-pulse" />
       </div>
       <div className="w-full flex flex-col">
        <div className="hidden sm:grid grid-cols-[80px_1fr_auto_auto_auto] gap-6 pb-4 border-b border-bone-white/10">
         <div className="w-10 h-4 bg-bone-white/10 animate-pulse" />
         <div className="w-16 h-4 bg-bone-white/10 animate-pulse" />
         <div className="w-16 h-4 bg-bone-white/10 animate-pulse" />
         <div className="w-16 h-4 bg-bone-white/10 animate-pulse" />
         <div className="w-12 h-4 bg-bone-white/10 animate-pulse ml-auto" />
        </div>
        <div className="flex flex-col divide-y divide-bone-white/10">
         {repeat(4).map((index) => (
          <SkeletonCartItem key={index} />
         ))}
        </div>
       </div>
      </div>
     </div>
     <div className="flex flex-col gap-y-8 bg-ink-black border border-bone-white/10 p-6 sm:p-8">
      <SkeletonOrderSummary />
      <SkeletonCodeForm />
     </div>
    </div>
   </div>
  </div>
 )
}

export default SkeletonCartPage
