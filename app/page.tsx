import { Suspense } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { auth } from "@/lib/auth"

async function RedirectToHome() {
  await connection()

  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    return redirect("/auth/login")
  }

  const role = (session.user as { role?: string }).role
  return redirect(role === "PHARMACIST" ? "/pos" : "/dashboard")
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <RedirectToHome />
    </Suspense>
  )
}
