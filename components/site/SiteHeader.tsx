"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { EMPLOYER_SOLUTIONS, SITE } from "@/components/site/site-links"
import { cn } from "@/lib/utils"

export type SiteSection = "home" | "seekers" | "employers" | "centers" | "team" | ""

const linkCls = "inline-flex min-h-11 items-center px-1 text-[15px] font-medium transition-colors hover:text-mk-ink"
const mobileLinkCls = "flex min-h-12 items-center rounded-xl px-3 hover:bg-mk-paper-2"

/**
 * Marketing header. The announcement scrolls away; the bar below it stays pinned so the
 * navigation is reachable from anywhere on a long page.
 */
export function SiteHeader({ active = "" }: { active?: SiteSection }) {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const menuRef = useRef<HTMLSpanElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const mobileButton = useRef<HTMLButtonElement>(null)

  // Employers menu: close on a click outside or Escape (focus returns to its button).
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  // Mobile menu: Escape closes it and returns focus to the toggle.
  useEffect(() => {
    if (!mobile) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMobile(false)
      mobileButton.current?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [mobile])

  const tone = (key: SiteSection) =>
    active === key ? "text-mk-ink underline decoration-mk-accent decoration-[3px] underline-offset-[10px]" : "text-mk-muted"
  const current = (key: SiteSection) => (active === key ? ("page" as const) : undefined)

  return (
    <>
      <Link
        href={SITE.community}
        className="mk-dark block bg-mk-brand px-4 py-2.5 text-center text-sm font-medium text-mk-on-brand hover:text-mk-on-brand"
      >
        <b className="mr-2 rounded-full bg-mk-accent px-2 py-0.5 text-[13px] text-mk-ink">New</b>
        Recruiters answer your questions every Thursday.{" "}
        <span className="font-semibold underline decoration-mk-accent decoration-2 underline-offset-4">Sign up to join</span>
      </Link>
      <header className="mk-on-light sticky top-0 z-30 border-b border-mk-line bg-mk-paper/95 text-mk-ink backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center gap-3 px-5 sm:gap-7 sm:px-8">
          <Link href={SITE.home} aria-label="swypejobs home" aria-current={current("home")} className="inline-flex min-h-11 items-center">
            <Logo size={25} />
          </Link>
          <nav aria-label="Main" className="ml-3 hidden items-center gap-[22px] lg:flex">
            <Link className={cn(linkCls, tone("seekers"))} href={SITE.seekers} aria-current={current("seekers")}>
              Job seekers
            </Link>
            <span
              className="relative"
              ref={menuRef}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
              }}
            >
              <button
                ref={menuButton}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="employers-menu"
                className={cn("inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-medium hover:text-mk-ink", tone("employers"))}
              >
                Employers
                <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} strokeWidth={2.4} aria-hidden />
              </button>
              {open ? (
                <div
                  id="employers-menu"
                  className="absolute -left-4 top-12 flex w-80 flex-col rounded-[16px] border border-mk-line bg-mk-card p-2 shadow-[0_24px_50px_-20px_rgba(5,30,22,.35)]"
                >
                  {EMPLOYER_SOLUTIONS.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className="flex flex-col gap-0.5 rounded-xl px-3.5 py-3 text-mk-ink hover:bg-mk-paper-2 hover:text-mk-ink"
                    >
                      <span className="font-semibold">{s.label}</span>
                      <span className="text-sm text-mk-muted">{s.blurb}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </span>
            <Link className={cn(linkCls, tone("centers"))} href={SITE.centers} aria-current={current("centers")}>
              Career centers
            </Link>
            <Link className={cn(linkCls, tone("team"))} href={SITE.story} aria-current={current("team")}>
              Our story
            </Link>
          </nav>
          <span className="ml-auto flex items-center gap-2.5">
            <Link className={cn(linkCls, "hidden text-mk-muted sm:inline-flex")} href={SITE.login}>
              Log in
            </Link>
            <Link
              href={SITE.signup}
              className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-mk-brand px-4 sm:px-[22px] text-[15px] font-semibold text-mk-on-brand hover:bg-mk-brand-2 hover:text-mk-on-brand"
            >
              Sign up
            </Link>
            <button
              ref={mobileButton}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-mk-line lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </span>
        </div>
        {mobile ? (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="flex max-h-[calc(100dvh-72px)] flex-col gap-0.5 overflow-y-auto overscroll-contain border-t border-mk-line px-5 py-4 lg:hidden"
          >
            <Link className={cn(mobileLinkCls, "font-semibold")} href={SITE.seekers} aria-current={current("seekers")}>
              Job seekers
            </Link>
            <span className="px-3 pt-3 text-sm font-semibold text-mk-muted">Employers</span>
            {EMPLOYER_SOLUTIONS.map((s) => (
              <Link key={s.href} className={mobileLinkCls} href={s.href}>
                {s.label}
              </Link>
            ))}
            <Link className={cn(mobileLinkCls, "font-semibold")} href={SITE.centers} aria-current={current("centers")}>
              Career centers
            </Link>
            <Link className={cn(mobileLinkCls, "font-semibold")} href={SITE.story} aria-current={current("team")}>
              Our story
            </Link>
            <Link className={cn(mobileLinkCls, "font-semibold")} href={SITE.login}>
              Log in
            </Link>
          </nav>
        ) : null}
      </header>
    </>
  )
}

/** Employer sub-pages. One row that scrolls sideways on small screens instead of wrapping. */
export function EmployerSubnav({ current }: { current: string }) {
  const strip = useRef<HTMLDivElement>(null)
  // Bring the current tab fully into view when the strip is narrower than its tabs.
  useEffect(() => {
    const el = strip.current
    const on = el?.querySelector<HTMLElement>("[aria-current=page]")
    if (!el || !on) return
    const overflow = on.offsetLeft + on.offsetWidth - (el.clientWidth - 20)
    if (overflow > 0) el.scrollLeft = overflow
  }, [current])
  return (
    <nav aria-label="Employer solutions" className="mk-on-light border-b border-mk-line bg-mk-paper">
      <div ref={strip} className="mx-auto flex max-w-[1200px] items-center gap-1 overflow-x-auto px-5 py-2.5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
        <span className="mr-2.5 hidden shrink-0 text-sm text-mk-muted sm:inline">Employers</span>
        {EMPLOYER_SOLUTIONS.map((s) => {
          const on = s.href === current
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold",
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
