import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "The Addict | Streetwear That Hits Different | Dropping Soon",
  description:
    "Indian streetwear for people who refuse to blend in. Bold, denim-led clothing from The Addict. First drop coming soon. Sign up for early access.",
  keywords: [
    "The Addict",
    "Indian streetwear",
    "denim clothing India",
    "bold streetwear",
    "urban fashion India",
    "streetwear brand",
    "Gen-Z clothing",
    "new clothing brand India",
    "streetwear drops",
  ],
  openGraph: {
    title: "The Addict | Streetwear That Hits Different",
    description:
      "Indian streetwear for people who refuse to blend in. First drop coming soon.",
    url: "https://theaddict.store",
    siteName: "The Addict",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Addict | Streetwear That Hits Different",
    description:
      "Indian streetwear for people who refuse to blend in. First drop coming soon.",
  },
  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
