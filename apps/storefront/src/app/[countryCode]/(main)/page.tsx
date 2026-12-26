import { Metadata } from "next"
import HomeHero from "@/components/HomeHero"
import TheChapters from "@/components/TheChapters"
import WhyAddiction from "@/components/WhyAddiction"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "The Addict Store",
  description: "Premium Baggy Denim / Streetwear Essentials.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  return (
    <div className="w-full bg-ink-black text-bone-white">
      {/* 1. Hero Section */}
      <HomeHero />

      {/* 2. The Chapters (Drop Collections) */}
      <TheChapters />

      {/* 3. Why Addiction (Manifesto & Story) */}
      <WhyAddiction />
    </div>
  )
}
