import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import { Outfit, JetBrains_Mono } from "next/font/google"
import "styles/globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="dark" className={`${outfit.variable} ${jetbrainsMono.variable} font-sans dark`}>
      <body className={`${outfit.className} bg-ink-black font-normal text-bone-white antialiased`}>
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
