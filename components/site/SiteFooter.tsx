"use client"

import { useState } from "react"
import Link from "next/link"
import { Logo } from "@/components/brand/Logo"
import { openCookieSettings } from "@/components/site/CookieBanner"
import { PARTNER_EMAIL, SITE } from "@/components/site/site-links"

const fl = "inline-flex min-h-11 items-center sm:min-h-8 text-[15px] text-mk-on-brand-2 hover:text-mk-on-brand hover:underline"

const COLUMNS = [
  {
    title: "Job seekers",
    links: [
      { href: SITE.seekers, label: "How it works" },
      { href: SITE.login, label: "Log in" },
      { href: SITE.signup, label: "Sign up" },
    ],
  },
  {
    title: "Employers",
    links: [
      { href: SITE.employers, label: "How hiring works" },
      { href: SITE.individuals, label: "Individuals" },
      { href: SITE.smb, label: "Small and mid-size" },
      { href: SITE.enterprise, label: "Enterprise" },
    ],
  },
  {
    title: "Career centers",
    links: [
      { href: SITE.centers, label: "One app for your center" },
      { href: `${SITE.centers}#privacy`, label: "Student data and privacy" },
      { href: PARTNER_EMAIL, label: "Request a demo" },
    ],
  },
] as const

function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [state, setState] = useState<{ tone: "ok" | "err"; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setState({ tone: "err", text: "Enter a valid email address, like name@gmail.com." })
      return
    }
    setBusy(true)
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(json.error || "Could not subscribe. Try again.")
      setState({ tone: "ok", text: "You're subscribed. See you next month." })
      setEmail("")
    } catch (err) {
      setState({ tone: "err", text: err instanceof Error ? err.message : "Could not subscribe. Try again." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <form onSubmit={submit} className="mt-1.5 flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Email for updates"
          className="h-12 min-w-0 flex-1 rounded-full border-2 border-transparent bg-mk-paper px-[18px] text-[15px] text-mk-ink placeholder:text-mk-muted"
        />
        <button
          type="submit"
          disabled={busy}
          className="h-12 rounded-full bg-mk-accent px-5 font-semibold text-mk-ink hover:bg-mk-accent-2 disabled:opacity-60"
        >
          {busy ? "Subscribing" : "Subscribe"}
        </button>
      </form>
      <span role="status" className={`text-sm ${state?.tone === "err" ? "font-semibold text-[#FFB4A6]" : state ? "font-semibold text-mk-accent" : "text-mk-on-brand-2"}`}>
        {state?.text ?? "Career tips and new jobs, once a month."}
      </span>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="mk-dark border-t border-mk-line-brand bg-mk-brand text-mk-on-brand">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 pb-10 pt-16 sm:px-8">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex w-full min-w-0 max-w-[320px] flex-col gap-3.5">
            <Logo size={29} tone="light" />
            <span className="text-[15px] leading-[1.55] text-mk-on-brand-2">The career network for early talent in Pakistan.</span>
            <NewsletterForm />
          </div>
          <div className="grid w-full grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:w-auto sm:flex-wrap sm:gap-12">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex min-w-0 flex-col gap-2.5 sm:min-w-[160px]">
                <span className="text-[15px] font-bold">{col.title}</span>
                {col.links.map((l) => (
                  <Link key={l.label} className={fl} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex min-w-0 flex-col gap-2.5 sm:min-w-[160px]">
              <span className="text-[15px] font-bold">Company</span>
              <Link className={fl} href={SITE.story}>
                Our story
              </Link>
              <Link className={fl} href={SITE.privacy}>
                Privacy policy
              </Link>
              <Link className={fl} href={SITE.terms}>
                Terms of service
              </Link>
              <button type="button" className={`${fl} text-left`} onClick={openCookieSettings}>
                Cookie settings
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-mk-line-brand pt-6 text-sm text-mk-on-brand-2">
          <span>© {new Date().getFullYear()} SwypeJobs. Made in Karachi.</span>
          <a className={fl} href="mailto:hello@swypejobs.app">
            hello@swypejobs.app
          </a>
        </div>
      </div>
    </footer>
  )
}
