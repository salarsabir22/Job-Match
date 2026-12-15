"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const KEY = "sj-cookie-consent"
const OPEN_EVENT = "sj:cookie-settings"

type Consent = { analytics: boolean; marketing: boolean; at: string }

/** Re-open the banner from anywhere (footer "Cookie settings"). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? "bg-sj-violet" : "bg-sj-line-2"}`}
    >
      <span
        className="absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow transition-[left]"
        style={{ left: on ? 19 : 3 }}
      />
    </button>
  )
}

export function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [manage, setManage] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    // Read the saved choice after first paint so the banner never flashes for returning visitors.
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(KEY)
        if (saved) {
          const c = JSON.parse(saved) as Consent
          setAnalytics(Boolean(c.analytics))
          setMarketing(Boolean(c.marketing))
        } else {
          setOpen(true)
        }
      } catch {
        setOpen(true)
      }
    }, 600)
    const reopen = () => {
      setManage(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener(OPEN_EVENT, reopen)
    }
  }, [])

  const save = (a: boolean, m: boolean) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ analytics: a, marketing: m, at: new Date().toISOString() }))
    } catch {
      /* private mode: the choice lasts for this visit */
    }
    setAnalytics(a)
    setMarketing(m)
    setOpen(false)
    setManage(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie choices"
      className="fixed bottom-6 left-6 z-50 flex w-[400px] max-w-[calc(100vw-48px)] animate-in fade-in slide-in-from-bottom-3 flex-col gap-3.5 rounded-[20px] border border-sj-line bg-white p-[22px] text-sj-ink shadow-[0_24px_60px_rgba(14,14,16,.16)]"
    >
      <span className="font-display text-lg font-bold tracking-[-0.02em]">Cookies, quickly</span>
      <span className="text-sm leading-[1.55] text-sj-ink-2">
        We use cookies to keep the site working and make it better.{" "}
        <Link href="/privacy#cookies" className="font-semibold text-sj-ink underline-offset-2 hover:underline">
          Learn more
        </Link>
      </span>
      {manage ? (
        <div className="flex flex-col border-t border-sj-line">
          <div className="flex items-center gap-3 border-b border-sj-line py-3">
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-sm font-semibold">Essential</span>
              <span className="text-[13px] text-sj-muted">Keeps the site working.</span>
            </span>
            <span className="text-[13px] font-semibold text-sj-green">Always on</span>
          </div>
          <div className="flex items-center gap-3 border-b border-sj-line py-3">
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-sm font-semibold">Analytics</span>
              <span className="text-[13px] text-sj-muted">Helps us improve.</span>
            </span>
            <Toggle on={analytics} onClick={() => setAnalytics((v) => !v)} label="Analytics cookies" />
          </div>
          <div className="flex items-center gap-3 border-b border-sj-line py-3">
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-sm font-semibold">Marketing</span>
              <span className="text-[13px] text-sj-muted">Relevant ads elsewhere.</span>
            </span>
            <Toggle on={marketing} onClick={() => setMarketing((v) => !v)} label="Marketing cookies" />
          </div>
        </div>
      ) : null}
      <div className="flex gap-2">
        {manage ? (
          <button
            type="button"
            onClick={() => save(analytics, marketing)}
            className="h-10 flex-1 rounded-full bg-sj-ink font-semibold text-white"
          >
            Save choices
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => save(false, false)}
              className="h-10 flex-1 rounded-full border border-sj-line-2 bg-white font-semibold"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => save(true, true)}
              className="h-10 flex-1 rounded-full bg-sj-ink font-semibold text-white"
            >
              Accept all
            </button>
          </>
        )}
      </div>
      {!manage ? (
        <button type="button" onClick={() => setManage(true)} className="self-center text-sm font-semibold text-sj-muted hover:text-sj-ink">
          Manage
        </button>
      ) : null}
    </div>
  )
}
