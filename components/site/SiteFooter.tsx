"use client"

import { useState } from "react"
import Link from "next/link"
import { Logo } from "@/components/brand/Logo"
import { openCookieSettings } from "@/components/site/CookieBanner"
import { CONTACT_ADDRESS, PARTNER_EMAIL, SITE, emailLink } from "@/components/site/site-links"

const fl = "text-sm text-sj-muted hover:text-sj-violet-deep"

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
      { href: SITE.pricing, label: "Pricing" },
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
          className="h-[46px] min-w-0 flex-1 rounded-full border border-sj-line-2 bg-white px-[18px] text-sm outline-none focus-visible:ring-2 focus-visible:ring-sj-violet"
        />
        <button
          type="submit"
          disabled={busy}
          className="h-[46px] rounded-full bg-sj-violet px-[18px] font-semibold text-white disabled:opacity-60"
        >
          {busy ? "…" : "Subscribe"}
        </button>
      </form>
      <span role="status" className={`text-[13px] ${state?.tone === "err" ? "text-sj-red" : state ? "text-sj-green" : "text-sj-muted"}`}>
        {state?.text ?? "Career tips and new jobs, once a month."}
      </span>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-sj-lav-line bg-sj-lav-2 text-sj-ink">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 pb-10 pt-16 sm:px-8">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex max-w-[320px] flex-col gap-3.5">
            <Logo size={29} />
            <span className="text-sm leading-[1.55] text-sj-muted">The career network for early talent in Pakistan.</span>
            <NewsletterForm />
          </div>
          <div className="flex flex-wrap gap-12">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex min-w-[160px] flex-col gap-2.5">
                <span className="text-[13px] font-bold">{col.title}</span>
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    className={fl}
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex min-w-[160px] flex-col gap-2.5">
              <span className="text-[13px] font-bold">Company</span>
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
        <div className="flex flex-wrap justify-between gap-3 border-t border-sj-lav-line pt-6 text-sm text-sj-muted">
          <span>© {new Date().getFullYear()} SwypeJobs. Made in Karachi.</span>
          <a className={fl} href={emailLink()} target="_blank" rel="noopener noreferrer">
            {CONTACT_ADDRESS}
          </a>
        </div>
      </div>
    </footer>
  )
}
