"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import EmailForm from "@/components/EmailForm";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

const blurFadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.18 * i,
      duration: 0.75,
      ease: "easeOut" as const,
    },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.4,
      duration: 0.9,
      ease: "easeOut" as const,
    },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section – Everything sticks together and scrolls normally */}
      <div className="relative w-full min-h-[100svh] flex flex-col pt-16 sm:pt-20 lg:pt-24 pb-8 overflow-hidden bg-ink-black">
        {/* Denim Background Image for this section only */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/background.png" 
            alt="Denim Background" 
            fill 
            className="object-cover object-center" 
            priority 
          />
          {/* Vignette overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(5,8,20,0.5)_100%)]" />
        </div>

        {/* Character Image – Anchored to Bottom Right of Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="absolute bottom-0 right-[10%] xl:right-[15%] 2xl:right-[20%] z-10 pointer-events-none hidden lg:block"
        >
          <Image
            src="/character.png"
            alt="The Addict – Denim Streetwear"
            width={1200}
            height={1600}
            priority
            className="h-[75vh] xl:h-[80vh] 2xl:h-[85vh] w-auto object-contain object-bottom"
          />
        </motion.div>

        {/* Hero Content – Left Side on Desktop */}
        <div className="relative z-20 flex-1 px-4 md:px-6 lg:px-12 flex flex-col justify-center max-w-7xl mx-auto w-full">
          <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left gap-6 sm:gap-8 lg:gap-3 xl:gap-4 lg:w-1/2 lg:-ml-8 xl:-ml-16 2xl:-ml-24">
            
            {/* Headline Image */}
            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={blurFadeUp}
              className="w-full max-w-[18rem] sm:max-w-[22rem] md:max-w-md lg:max-w-sm xl:max-w-md mt-0"
            >
              <h1 className="sr-only">Coming Soon – The Addict Streetwear</h1>
              <Image
                src="/coming soon.png"
                alt="Coming Soon"
                width={1400}
                height={900}
                priority
                className="w-full h-auto object-contain"
              />
            </motion.div>



            {/* Sub-text */}
            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={blurFadeUp}
              className="text-sm sm:text-base text-bone-white/80 max-w-xs sm:max-w-md md:max-w-lg lg:max-w-md leading-relaxed font-medium"
            >
              <span className="font-bold uppercase bg-rust-pop text-bone-white px-1.5 py-0.5 mr-1">THE ADDICT</span> is being stitched together right now.
            </motion.p>

            {/* Signup Card */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={blurFadeUp}
              className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-lg mt-0"
            >
              <EmailForm />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <Marquee />

      {/* Footer */}
      <Footer />
    </>
  );
}
