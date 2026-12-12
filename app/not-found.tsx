import Link from "next/link"
import { DASHBOARD_ORIGIN } from "@/lib/auth-sites"

export const metadata = { title: "Page not found · SwypeJobs" }

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page doesn’t exist</h1>
      <p className="max-w-md text-muted-foreground">
        The link may be old or mistyped. Head back to the home page, or sign in to your dashboard.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
        >
          Back to home
        </Link>
        <a
          href={`${DASHBOARD_ORIGIN}/login`}
          className="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-medium"
        >
          Sign in
        </a>
      </div>
    </main>
  )
}
