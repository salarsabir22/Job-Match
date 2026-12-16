"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { EMPLOYER_SOLUTIONS, SITE } from "@/components/site/site-links"
import { cn } from "@/lib/utils"

export type SiteSection = "home" | "seekers" | "employers" | "centers" | "team" | ""

const linkCls = "inline-flex min-h-11 items-center px-1 text-[15px] font-medium transition-colors hover:text-mk-ink"

export function SiteHeader({ active = "" }: { active?: SiteSection }) {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const menuRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const tone = (key: SiteSection) =>
    active === key ? "text-mk-ink underline decoration-mk-marigold decoration-[3px] underline-offset-[10px]" : "text-mk-muted"

  return (
    <header className="mk-on-light relative z-30 border-b border-mk-line bg-mk-paper text-mk-ink">
      <Link
        href={SITE.community}
        className="mk-dark block bg-mk-field px-4 py-2.5 text-center text-sm font-medium text-mk-on-field hover:text-mk-on-field hover:underline"
      >
        <b className="mr-2 rounded-full bg-mk-marigold px-2 py-0.5 text-xs text-mk-ink">New</b>
        Community is live: ask recruiters anything, every Thursday
      </Link>
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-7 px-5 sm:px-8">
        <Link href={SITE.home} aria-label="swypejobs home" className="inline-flex items-center">
          <Logo size={25} />
        </Link>
        <nav aria-label="Main" className="ml-3 hidden items-center gap-[22px] lg:flex">
          <Link className={cn(linkCls, tone("seekers"))} href={SITE.seekers}>
            Job seekers
          </Link>
          <span className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={cn("inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-medium hover:text-mk-ink", tone("employers"))}
            >
              Employers
              <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} strokeWidth={2.4} />
            </button>
            {open ? (
              <div className="absolute -left-4 top-12 flex w-80 flex-col rounded-[16px] border border-mk-line bg-mk-card p-2 shadow-[0_24px_50px_-20px_rgba(5,30,22,.35)]">
                {EMPLOYER_SOLUTIONS.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="flex flex-col gap-0.5 rounded-xl px-3.5 py-3 text-mk-ink hover:bg-mk-paper hover:text-mk-ink"
                  >
                    <span className="font-semibold">{s.label}</span>
                    <span className="text-sm text-mk-muted">{s.blurb}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </span>
          <Link className={cn(linkCls, tone("centers"))} href={SITE.centers}>
            Career centers
          </Link>
          <Link className={cn(linkCls, tone("team"))} href={SITE.story}>
            Our story
          </Link>
        </nav>
        <span className="ml-auto flex items-center gap-2.5">
          <Link className={cn(linkCls, "hidden text-mk-muted sm:inline-flex")} href={SITE.login}>
            Log in
          </Link>
          <Link
            href={SITE.signup}
            className="inline-flex h-11 items-center rounded-full bg-mk-field px-[22px] text-[15px] font-semibold text-mk-on-field hover:bg-mk-field-2 hover:text-mk-on-field"
          >
            Sign up
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-mk-line lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </span>
      </div>
      {mobile ? (
        <nav aria-label="Main" className="flex flex-col gap-1 border-t border-mk-line px-5 py-4 lg:hidden">
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-mk-paper-2" href={SITE.seekers}>
            Job seekers
          </Link>
          <span className="px-3 pt-3 text-sm font-semibold text-mk-muted">Employers</span>
          {EMPLOYER_SOLUTIONS.map((s) => (
            <Link key={s.href} className="rounded-xl px-3 py-3 hover:bg-mk-paper-2" href={s.href}>
              {s.label}
            </Link>
          ))}
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-mk-paper-2" href={SITE.centers}>
            Career centers
          </Link>
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-mk-paper-2" href={SITE.story}>
            Our story
          </Link>
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-mk-paper-2" href={SITE.login}>
            Log in
          </Link>
        </nav>
      ) : null}
    </header>
  )
}

export function EmployerSubnav({ current }: { current: string }) {
  return (
    <nav aria-label="Employer solutions" className="mk-on-light border-b border-mk-line bg-mk-paper">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-1 px-5 py-2.5 sm:px-8">
        <span className="mr-2.5 text-sm text-mk-muted">Employers</span>
        {EMPLOYER_SOLUTIONS.map((s) => {
          const on = s.href === current
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold",
                on ? "bg-mk-ink text-mk-paper hover:text-mk-paper" : "text-mk-ink-2 hover:bg-mk-paper-2"
              )}
            >
              {s.short}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
