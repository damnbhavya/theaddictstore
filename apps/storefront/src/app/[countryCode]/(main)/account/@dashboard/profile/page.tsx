import { Metadata } from "next"
import ProfilePhone from "@modules/account/components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Profile | The Addict Store",
  description: "View and edit your profile details.",
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="w-full flex flex-col gap-y-8" data-testid="profile-page-wrapper">
      <div className="pb-4 border-b border-bone-white/10">
        <h1 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          PROFILE
        </h1>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-1 max-w-xl">
          Manage your personal details and default billing address.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-bone-white/10 w-full border border-bone-white/10 bg-ink-black/40">
        <div className="p-6">
          <ProfileName customer={customer} />
        </div>
        <div className="p-6">
          <ProfileEmail customer={customer} />
        </div>
        <div className="p-6">
          <ProfilePhone customer={customer} />
        </div>
        <div className="p-6">
          <ProfileBillingAddress customer={customer} regions={regions} />
        </div>
      </div>
    </div>
  )
}
