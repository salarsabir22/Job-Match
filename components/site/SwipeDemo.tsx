"use client"

import { useEffect, useRef, useState } from "react"
import { Check, X } from "lucide-react"

const JOBS = [
  { kind: "Internship", city: "Lahore", title: "Engineering intern", co: "Indus Systems", where: "Hybrid, summer 2026", tags: ["TypeScript", "APIs"], foot: "PKR 80–120k a month" },
  { kind: "Entry level", city: "Remote", title: "Data analyst", co: "Sahil Apps", where: "Remote, starts January", tags: ["SQL", "Dashboards"], foot: "Data and analytics team" },
  { kind: "Internship", city: "Remote", title: "Product design intern", co: "Pixelhaus", where: "Remote, summer 2026", tags: ["Figma", "Research"], foot: "PKR 60–90k a month" },
  { kind: "Graduate programme", city: "Karachi", title: "Management trainee", co: "Kinara Consumer", where: "On-site, 12 months", tags: ["Excel", "Communication"], foot: "Supply chain team" },
  { kind: "Internship", city: "Karachi", title: "Marketing intern", co: "Arzoo Retail", where: "Hybrid, 3 months", tags: ["Canva", "Social media"], foot: "Brand marketing team" },
]

const EASE = "transform .5s cubic-bezier(.3,.8,.3,1), opacity .4s"
/** Cards underneath sit slightly askew, like a stack on a table. */
const REST = ["none", "translate(10px, 12px) rotate(3deg)", "translate(-12px, 20px) rotate(-4deg)"]

/** The home hero: a stack of job cards visitors can drag, click, or drive with the arrow keys. */
export function SwipeDemo() {
  const [n, setN] = useState(0)
  const [sent, setSent] = useState(0)
  const [fly, setFly] = useState(0)
  const [snap, setSnap] = useState(false)
  const [match, setMatch] = useState<{ id: number; text: string } | null>(null)
  const [hint, setHint] = useState(true)
  const drag = useRef<{ x: number; dx: number; el: HTMLDivElement } | null>(null)
  const timers = useRef<number[]>([])
  const matchId = useRef(0)

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const fling = (d: 1 | -1) => {
    if (fly) return
    const job = JOBS[n % JOBS.length]
    const nextSent = sent + (d > 0 ? 1 : 0)
    setHint(false)
    setFly(d)
    setSent(nextSent)
    if (d > 0) {
      const id = ++matchId.current
      setMatch({ id, text: nextSent >= 3 ? "That's 3. Sign up to send real ones." : `Sent to ${job.co}` })
      later(() => setMatch((m) => (m?.id === id ? null : m)), 2600)
    }
    later(() => {
      setN((v) => v + 1)
      setFly(0)
      setSnap(true)
      later(() => setSnap(false), 40)
    }, 460)
  }

  const stamps = (el: HTMLElement, dx: number) => {
    const y = el.querySelector<HTMLElement>("[data-st=y]")
    const no = el.querySelector<HTMLElement>("[data-st=n]")
    if (y) y.style.opacity = String(Math.max(0, Math.min(1, dx / 100)))
    if (no) no.style.opacity = String(Math.max(0, Math.min(1, -dx / 100)))
  }

  return (
    <div className="flex flex-col items-center gap-7">
      <div
        tabIndex={0}
        role="group"
        aria-roledescription="job card stack"
        aria-label="Sample job cards. Drag a card, or press the left arrow to pass and the right arrow to show interest."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            fling(1)
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault()
            fling(-1)
          }
        }}
        className={`relative h-[400px] w-[min(330px,82vw)] cursor-grab touch-none select-none rounded-[22px] active:cursor-grabbing ${hint ? "mk-hint" : ""}`}
      >
        {[2, 1, 0].map((k) => {
          const job = JOBS[(n + k) % JOBS.length]
          const top = k === 0
          let transform = REST[k]
          let opacity = 1
          if (top && fly) {
            transform = `translateX(${fly * 140}%) rotate(${fly * 18}deg)`
            opacity = 0
          }
          return (
            <div
              key={`${n + k}`}
              aria-hidden={!top}
              className={`absolute inset-0 flex flex-col rounded-[20px] bg-mk-card p-6 text-mk-ink shadow-[0_24px_40px_-24px_rgba(0,0,0,.6)] ${top ? "mk-top-card" : ""}`}
              style={{ transform, opacity, zIndex: 3 - k, transition: snap ? "none" : EASE }}
              onPointerDown={(e) => {
                if (!top || fly) return
                const el = e.currentTarget
                drag.current = { x: e.clientX, dx: 0, el }
                el.style.transition = "none"
                setHint(false)
                try {
                  el.setPointerCapture(e.pointerId)
                } catch {
                  /* older browsers */
                }
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!top || !d) return
                d.dx = e.clientX - d.x
                d.el.style.transform = `translate(${d.dx}px,${d.dx * 0.04}px) rotate(${d.dx / 16}deg)`
                stamps(d.el, d.dx)
              }}
              onPointerUp={() => {
                const d = drag.current
                if (!top || !d) return
                drag.current = null
                d.el.style.transition = EASE
                stamps(d.el, 0)
                if (Math.abs(d.dx) > 90) {
                  d.el.style.transform = ""
                  fling(d.dx > 0 ? 1 : -1)
                } else {
                  d.el.style.transform = "none"
                }
              }}
              onPointerCancel={() => {
                const d = drag.current
                if (!d) return
                drag.current = null
                d.el.style.transition = EASE
                d.el.style.transform = "none"
                stamps(d.el, 0)
              }}
            >
              <span
                data-st="y"
                className="mk-wide absolute right-5 top-5 rotate-[10deg] rounded-md border-[3px] border-mk-field px-2 py-0.5 text-sm font-extrabold text-mk-field opacity-0"
              >
                Interested
              </span>
              <span
                data-st="n"
                className="mk-wide absolute left-5 top-5 -rotate-[10deg] rounded-md border-[3px] border-mk-coral px-2 py-0.5 text-sm font-extrabold text-mk-coral opacity-0"
              >
                Pass
              </span>
              <span className="mt-9 flex items-center justify-between text-sm font-semibold text-mk-muted">
                <span>{job.kind}</span>
                <span>{job.city}</span>
              </span>
              <span className="mk-wide mt-4 text-[26px] font-extrabold leading-[1.02]">{job.title}</span>
              <span className="mt-3 text-base font-semibold">{job.co}</span>
              <span className="text-[15px] text-mk-muted">{job.where}</span>
              <span className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span key={t} className="rounded-full border-2 border-mk-line px-3 py-0.5 text-sm font-semibold text-mk-ink-2">
                    {t}
                  </span>
                ))}
              </span>
              <span className="mt-auto border-t-2 border-dashed border-mk-line pt-4 text-[15px] font-bold">{job.foot}</span>
            </div>
          )
        })}

        <div role="status" aria-live="polite" className="pointer-events-none absolute -bottom-6 left-1/2 z-10 w-max max-w-[110%]">
          {match ? (
            <span
              key={match.id}
              className="mk-match flex items-center gap-2.5 rounded-[14px] bg-mk-marigold px-4 py-2.5 text-mk-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,.6)]"
              style={{ transform: "translate(-50%, 0) rotate(-2deg)" }}
            >
              <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
              <span className="flex flex-col leading-tight">
                <b className="text-[15px]">Application sent</b>
                <span className="text-sm">{match.text}</span>
              </span>
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-6">
        <button
          type="button"
          onClick={() => fling(-1)}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-mk-on-field/50 text-mk-on-field transition-colors hover:border-mk-coral hover:bg-mk-coral"
        >
          <X className="h-6 w-6" strokeWidth={3} aria-hidden />
          <span className="sr-only">Pass</span>
        </button>
        <span className="min-w-[72px] text-center text-sm font-semibold text-mk-on-field-2">
          {sent} sent
        </span>
        <button
          type="button"
          onClick={() => fling(1)}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-mk-marigold text-mk-ink transition-colors hover:bg-mk-marigold-2"
        >
          <Check className="h-7 w-7" strokeWidth={3} aria-hidden />
          <span className="sr-only">Show interest</span>
        </button>
      </div>
      <p className="m-0 text-center text-[15px] text-mk-on-field-2">Try it: drag the top card, or use the buttons.</p>
    </div>
  )
}
