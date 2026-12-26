import { cookies as nextCookies } from "next/headers"

async function ProductOnboardingCta() {
  const cookies = await nextCookies()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  if (!isOnboarding) {
    return null
  }

  return (
    <div className="max-w-4xl h-full bg-ink-black border border-bone-white/20 w-full p-6 my-4">
      <div className="flex flex-col gap-y-3 text-center sm:text-left">
        <p className="text-white text-base font-normal tracking-wide" style={{ color: "#FFFFFF" }}>
          Demo product created successfully 🎉
        </p>
        <p className="text-bone-white/60 text-xs font-light tracking-wide">
          You can continue configuring your store catalog in the Medusa admin.
        </p>
        <div className="pt-2">
          <a
            href="http://localhost:7001/a/orders?onboarding_step=create_order_nextjs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-bone-white text-ink-black font-normal text-xs uppercase tracking-wider hover:bg-transparent hover:text-bone-white border border-bone-white transition-all"
          >
            CONTINUE SETUP IN ADMIN
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProductOnboardingCta
