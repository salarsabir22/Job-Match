"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { EMPLOYER_SOLUTIONS, SITE } from "@/components/site/site-links"
import { cn } from "@/lib/utils"

export type SiteSection = "home" | "seekers" | "employers" | "centers" | "team" | "pricing" | ""

const linkCls = "px-1 py-2 text-sm font-medium transition-colors hover:text-sj-ink"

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

  const tone = (key: SiteSection) => (active === key ? "text-sj-ink" : "text-sj-muted")

  return (
    <header className="relative z-30 border-b border-sj-line bg-white text-sj-ink">
      <Link
        href={SITE.community}
        className="block bg-sj-violet px-4 py-2.5 text-center text-sm font-medium text-white hover:text-white"
      >
        <b className="mr-2 rounded-full bg-sj-lime px-2 py-0.5 text-xs text-sj-ink">New</b>
        Community is live: ask recruiters anything, every Thursday →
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
              className={cn("inline-flex items-center gap-1.5 px-1 py-2 text-sm font-medium hover:text-sj-ink", tone("employers"))}
            >
              Employers
              <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} strokeWidth={2.4} />
            </button>
            {open ? (
              <div className="absolute -left-4 top-11 flex w-80 flex-col rounded-[18px] border border-sj-line bg-white p-2 shadow-[0_24px_50px_rgba(14,14,16,.14)]">
                {EMPLOYER_SOLUTIONS.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="flex flex-col gap-0.5 rounded-xl px-3.5 py-3 text-sj-ink hover:bg-sj-lav-2"
                  >
                    <span className="font-semibold">{s.label}</span>
                    <span className="text-[13px] text-sj-muted">{s.blurb}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </span>
          <Link className={cn(linkCls, tone("centers"))} href={SITE.centers}>
            Career centers
          </Link>
          <Link className={cn(linkCls, tone("pricing"))} href={SITE.pricing}>
            Pricing
          </Link>
          <Link className={cn(linkCls, tone("team"))} href={SITE.story}>
            Our story
          </Link>
        </nav>
        <span className="ml-auto flex items-center gap-2.5">
          <Link className={cn(linkCls, "hidden text-sj-muted sm:inline")} href={SITE.login}>
            Log in
          </Link>
          <Link
            href={SITE.signup}
            className="inline-flex h-10 items-center rounded-full bg-sj-ink px-[22px] text-sm font-semibold text-white hover:text-white"
          >
            Sign up
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sj-line lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </span>
      </div>
      {mobile ? (
        <nav aria-label="Main" className="flex flex-col gap-1 border-t border-sj-line px-5 py-4 lg:hidden">
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-sj-stone" href={SITE.seekers}>
            Job seekers
          </Link>
          <span className="px-3 pt-3 text-xs font-bold uppercase tracking-wide text-sj-muted">Employers</span>
          {EMPLOYER_SOLUTIONS.map((s) => (
            <Link key={s.href} className="rounded-xl px-3 py-3 hover:bg-sj-stone" href={s.href}>
              {s.label}
            </Link>
          ))}
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-sj-stone" href={SITE.centers}>
            Career centers
          </Link>
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-sj-stone" href={SITE.pricing}>
            Pricing
          </Link>
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-sj-stone" href={SITE.story}>
            Our story
          </Link>
          <Link className="rounded-xl px-3 py-3 font-semibold hover:bg-sj-stone" href={SITE.login}>
            Log in
          </Link>
        </nav>
      ) : null}
    </header>
  )
}

export function EmployerSubnav({ current }: { current: string }) {
  return (
    <nav aria-label="Employer solutions" className="border-b border-[#EEEEEB] bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-1 px-5 py-2.5 sm:px-8">
        <span className="mr-2.5 text-sm text-[#6B6B73]">Employers</span>
        {EMPLOYER_SOLUTIONS.map((s) => {
          const on = s.href === current
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "inline-flex h-[38px] items-center rounded-full px-4 text-sm font-semibold",
                on ? "bg-sj-ink text-white hover:text-white" : "text-sj-ink-2 hover:bg-sj-stone"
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
