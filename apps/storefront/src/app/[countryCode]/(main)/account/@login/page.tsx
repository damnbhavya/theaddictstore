import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "Sign In | The Addict Store",
  description: "Sign in or create your The Addict Store account.",
}

export default function Login() {
 return <LoginTemplate />
}
