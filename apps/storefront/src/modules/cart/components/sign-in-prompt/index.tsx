import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HugeiconsIcon } from "@hugeicons/react"
import { UserIcon, ArrowRight02Icon } from "@hugeicons/core-free-icons"

const SignInPrompt = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-bone-white/[0.02] border border-bone-white/10 mb-6">
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="w-9 h-9 shrink-0 border border-bone-white/10 flex items-center justify-center text-bone-white/70 bg-bone-white/[0.03]">
          <HugeiconsIcon icon={UserIcon} size={18} />
        </div>
        <div>
          <h2 className="text-xs font-mono tracking-widest text-bone-white uppercase">
            HAVE AN ACCOUNT?
          </h2>
          <p className="text-[11px] text-bone-white/50 font-mono mt-0.5">
            Sign in for saved shipping details and order history.
          </p>
        </div>
      </div>
      <div className="shrink-0">
        <LocalizedClientLink href="/account">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-bone-white/30 text-bone-white text-xs font-mono tracking-wider uppercase hover:border-bone-white hover:bg-bone-white hover:text-ink-black transition-all cursor-pointer"
            data-testid="sign-in-button"
          >
            <span>SIGN IN</span>
            <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
          </button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default SignInPrompt
