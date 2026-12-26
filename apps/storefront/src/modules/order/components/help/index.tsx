import { Heading } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import React from "react"

const Help = () => {
 return (
  <div className="mt-6">
   <Heading className="text-xl font-light text-bone-white">Need help?</Heading>
   <div className="text-sm my-2 text-bone-white/70">
    <ul className="gap-y-2 flex flex-col">
     <li>
      <LocalizedClientLink href="/contact" className="hover:text-bone-white transition-colors">Contact</LocalizedClientLink>
     </li>
     <li>
      <LocalizedClientLink href="/contact" className="hover:text-bone-white transition-colors">
       Returns & Exchanges
      </LocalizedClientLink>
     </li>
    </ul>
   </div>
  </div>
 )
}

export default Help

