import { Metadata } from "next"
import { notFound } from "next/navigation"
import AddressBook from "@modules/account/components/address-book"
import { getRegion } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Addresses | The Addict Store",
  description: "View and manage your shipping addresses.",
}

export default async function Addresses(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const customer = await retrieveCustomer()
  const region = await getRegion(countryCode)

  if (!customer || !region) {
    notFound()
  }

  return (
    <div className="w-full flex flex-col gap-y-8" data-testid="addresses-page-wrapper">
      <div className="pb-4 border-b border-bone-white/10">
        <h1 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          ADDRESSES
        </h1>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light mt-1 max-w-xl">
          Manage your saved delivery addresses for faster checkout.
        </p>
      </div>
      <AddressBook customer={customer} region={region} />
    </div>
  )
}
