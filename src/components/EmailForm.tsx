"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Script from "next/script";

type Status = "idle" | "loading" | "success" | "error";

const AsteriskIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
  </svg>
);

export default function EmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim()) {
      setErrorMsg("Drop your email first.");
      setStatus("error");
      return;
    }

    if (!validate(email)) {
      setErrorMsg("That doesn't look like a real email.");
      setStatus("error");
      return;
    }

    const turnstileToken = (document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement)?.value;
    if (!turnstileToken) {
      setErrorMsg("Please complete the verification check.");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, turnstileToken }),
      });

      if (!res.ok) throw new Error('Failed');

      setStatus("success");
      setEmail("");
    } catch {
      setErrorMsg("Something went wrong. Try again.");
      setStatus("error");
    } finally {
      if (typeof window !== 'undefined' && (window as any).turnstile) {
        (window as any).turnstile.reset();
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 items-center">
      {/* Denim Patch Container */}
      <div
        className="w-full relative overflow-hidden p-5 sm:p-6 md:p-8 mt-1"
        style={{
          backgroundImage: "url('/denim patch.webp')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* We use a relative wrapper to ensure form and success states take exact same space */}
        <div className="relative w-full">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="absolute opacity-0 pointer-events-none -z-10">
            <div className="cf-turnstile" data-sitekey="0x4AAAAAAD3GnKwlEgsR7VZz" data-size="invisible"></div>
          </div>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4 sm:gap-6 w-full"
              >
                <div className="font-[family-name:var(--font-jetbrains)] text-bone-white/90 text-sm md:text-base uppercase tracking-widest leading-relaxed text-left">
                  <p>You&apos;re on the list.</p>
                  <p>We&apos;ll hit you up soon.</p>
                </div>
                <div className="flex w-full black-glass border">
                  <button
                    onClick={() => setStatus('idle')}
                    className="w-full px-4 py-2.5 sm:py-3 bg-transparent text-bone-white font-[family-name:var(--font-jetbrains)] text-sm md:text-base outline-none hover:bg-bone-white/5 transition-colors uppercase tracking-widest text-left flex justify-between items-center"
                  >
                    <span>Submit another email</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M5 12l7-7M5 12l7 7" /></svg>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-bone-white/70 font-[family-name:var(--font-jetbrains)] text-[10px] sm:text-xs uppercase tracking-widest mt-1">
                  <AsteriskIcon /> <span>Welcome to the club.</span>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4 sm:gap-6 w-full"
              >
                <div className="font-[family-name:var(--font-jetbrains)] text-bone-white/90 text-sm md:text-base uppercase tracking-widest leading-relaxed text-left">
                  <p>Subscribe to our mail</p>
                  <p>Be the first to know.</p>
                </div>

                <div className="flex w-full black-glass border group focus-within:border-bone-white/40 transition-colors">
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    className="flex-1 px-4 py-2.5 sm:py-3 bg-transparent text-bone-white font-[family-name:var(--font-jetbrains)] text-sm md:text-base outline-none placeholder:text-bone-white/50"
                  />
                  <button
                    id="notify-btn"
                    type="submit"
                    disabled={status === "loading"}
                    className="px-5 bg-stone text-ink-black flex items-center justify-center hover:bg-stone/80 transition-colors shrink-0 disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    )}
                  </button>
                </div>

                {errorMsg ? (
                  <div className="flex items-center gap-2 text-rust-pop font-[family-name:var(--font-jetbrains)] text-[10px] sm:text-xs uppercase tracking-widest mt-1">
                    <AsteriskIcon /> <span>{errorMsg}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-rust-pop font-[family-name:var(--font-jetbrains)] text-[10px] sm:text-xs uppercase tracking-widest mt-1">
                    <AsteriskIcon /> <span>No spam. Just the good stuff.</span>
                  </div>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
