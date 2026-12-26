"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import Input from "@modules/common/components/input"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, SecurityCheckIcon } from "@hugeicons/core-free-icons"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div className="w-full flex flex-col" data-testid="login-page">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-light text-bone-white uppercase tracking-tight">
          SIGN IN
        </h2>
        <p className="text-xs sm:text-sm text-bone-white/60 font-light tracking-wide mt-2">
          Sign in to access your orders, wishlist, and saved addresses.
        </p>
      </div>

      <form className="w-full flex flex-col gap-y-5" action={formAction}>
        <div className="flex flex-col w-full gap-y-4">
          <div>
            <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase mb-2">
              EMAIL *
            </label>
            <Input
              label="you@example.com"
              name="email"
              type="email"
              title="Enter a valid email address."
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              data-testid="email-input"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[11px] font-mono tracking-widest text-bone-white/60 uppercase">
                PASSWORD *
              </label>
            </div>
            <Input
              label="Enter password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              data-testid="password-input"
            />
          </div>
        </div>

        <ErrorMessage error={message} data-testid="login-error-message" />

        <div className="pt-2">
          <SignInButton />
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-bone-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-bone-white/40 font-mono text-[10px] tracking-widest uppercase">
          <HugeiconsIcon icon={SecurityCheckIcon} size={14} className="text-emerald-400" />
          <span>SECURE LOGIN</span>
        </div>

        <div className="text-bone-white/60">
          <span>New to The Addict? </span>
          <button
            type="button"
            onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
            className="text-bone-white underline underline-offset-4 hover:text-bone-white/80 transition-colors uppercase tracking-wider font-normal cursor-pointer"
            data-testid="register-button"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  )
}

function SignInButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="group relative w-full h-14 bg-bone-white text-ink-black border border-bone-white hover:bg-transparent hover:text-bone-white transition-all duration-300 flex items-center justify-center gap-3 font-normal text-xs sm:text-sm tracking-[0.2em] uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none"
      data-testid="sign-in-button"
    >
      <span>{pending ? "SIGNING IN..." : "SIGN IN"}</span>
      <HugeiconsIcon
        icon={ArrowRight02Icon}
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </button>
  )
}

export default Login
