"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="w-full flex flex-col" data-testid="register-page">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          CREATE ACCOUNT
        </h2>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light tracking-wide mt-2">
          Create an account to track your orders, save items to your wishlist, and checkout faster.
        </p>
      </div>

      <form className="w-full flex flex-col gap-y-5" action={formAction}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
              FIRST NAME *
            </label>
            <Input
              label="First name"
              name="first_name"
              required
              autoComplete="given-name"
              data-testid="first-name-input"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
              LAST NAME *
            </label>
            <Input
              label="Last name"
              name="last_name"
              required
              autoComplete="family-name"
              data-testid="last-name-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
            EMAIL *
          </label>
          <Input
            label="you@example.com"
            name="email"
            required
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            data-testid="email-input"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
            PHONE NUMBER
          </label>
          <Input
            label="+91 98765 43210"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
            PASSWORD *
          </label>
          <Input
            label="Enter password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>

        <ErrorMessage error={message} data-testid="register-error" />

        <div className="text-[11px] text-bone-white/50 leading-relaxed font-light">
          By creating an account, you acknowledge and agree to The Addict Store&apos;s{" "}
          <LocalizedClientLink
            href="/content/terms-of-use"
            className="text-bone-white/80 underline underline-offset-2 hover:text-bone-white transition-colors"
          >
            Terms of Use
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink
            href="/content/privacy-policy"
            className="text-bone-white/80 underline underline-offset-2 hover:text-bone-white transition-colors"
          >
            Privacy Policy
          </LocalizedClientLink>
          .
        </div>

        <div className="pt-2">
          <SignUpButton />
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-bone-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-bone-white/40 font-mono text-[10px] tracking-widest uppercase">
          <HugeiconsIcon icon={SecurityCheckIcon} size={14} className="text-emerald-400" />
          <span>SECURE REGISTRATION</span>
        </div>

        <div className="text-bone-white/60">
          <span>Already registered? </span>
          <button
            type="button"
            onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
            className="text-bone-white underline underline-offset-4 hover:text-bone-white/80 transition-colors uppercase tracking-wider font-normal cursor-pointer"
          >
            Sign In Here
          </button>
        </div>
      </div>
    </div>
  )
}

function SignUpButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="group relative w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all duration-300 flex items-center justify-center gap-3 font-normal text-xs sm:text-sm tracking-[0.2em] uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none"
      data-testid="register-button"
    >
      <span>{pending ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </button>
  )
}

export default Register
