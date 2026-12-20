"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Pointer, X } from "lucide-react"
import { Logo } from "@/components/brand/Logo"

const JOBS = [
  { meta: "Internship · Lahore", title: "Engineering intern", co: "Indus Systems", where: "Hybrid · Summer 2026", tags: ["TypeScript", "APIs"], foot: "PKR 80–120k / month" },
  { meta: "Entry-level · Remote", title: "Data analyst", co: "Sahil Apps", where: "Remote · starts January", tags: ["SQL", "Dashboards"], foot: "Team: Data and analytics" },
  { meta: "Internship · Remote", title: "Product design intern", co: "Pixelhaus", where: "Remote · Summer 2026", tags: ["Figma", "Research"], foot: "PKR 60–90k / month" },
  { meta: "Graduate programme · Karachi", title: "Management trainee", co: "Kinara Consumer", where: "On-site · 12 months", tags: ["Excel", "Communication"], foot: "Team: Supply chain" },
  { meta: "Internship · Karachi", title: "Marketing intern", co: "Arzoo Retail", where: "Hybrid · 3 months", tags: ["Canva", "Social media"], foot: "Team: Brand marketing" },
]

const EASE = "transform .5s cubic-bezier(.3,.8,.3,1), opacity .4s"

/** The hero phone: a small swipe deck visitors can drag, click or drive with arrow keys. */
export function SwipeDemo() {
  const [n, setN] = useState(0)
  const [sent, setSent] = useState(0)
  const [fly, setFly] = useState(0)
  const [snap, setSnap] = useState(false)
  const [chip, setChip] = useState<string | null>(null)
  const [demo, setDemo] = useState(true)
  const drag = useRef<{ x: number; dx: number; el: HTMLDivElement } | null>(null)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const fling = (d: 1 | -1) => {
    if (fly) return
    const job = JOBS[n % JOBS.length]
    const nextSent = sent + (d > 0 ? 1 : 0)
    setDemo(false)
    setFly(d)
    setSent(nextSent)
    if (d > 0) {
      setChip(nextSent >= 3 ? "3 sent. Sign up to send real ones." : `Sent to ${job.co}`)
      later(() => setChip(null), 2400)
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
    <div className="flex flex-col items-center gap-[18px]">
      <div
        className={`relative h-[620px] w-[310px] select-none overflow-hidden rounded-[46px] border-8 border-white bg-[linear-gradient(165deg,#fff,#F0ECFF)] shadow-[0_40px_80px_-34px_rgba(109,74,255,.55),0_0_0_1px_#E7E7E4] ${demo ? "sj-demo" : ""}`}
      >
        <span aria-hidden className="absolute left-1/2 top-2.5 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-sj-ink" />
        <div className="absolute left-5 right-5 top-11 flex items-center justify-between">
          <Logo size={17} />
          <span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold shadow-[0_0_0_1px_#E7E7E4]">✓ {sent} sent</span>
        </div>
        <div
          tabIndex={0}
          role="group"
          aria-label="Job cards. Drag, or press the left and right arrow keys to pass or show interest."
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
          className="absolute left-[7%] right-[7%] top-[92px] h-[330px] cursor-grab touch-none outline-none focus-visible:ring-2 focus-visible:ring-sj-violet active:cursor-grabbing"
        >
          {[0, 1, 2].map((k) => {
            const job = JOBS[(n + k) % JOBS.length]
            const top = k === 0
            let transform = k === 0 ? "none" : k === 1 ? "translateY(14px) scale(.95)" : "translateY(26px) scale(.9)"
            let opacity = 1
            if (top && fly) {
              transform = `translateX(${fly * 135}%) rotate(${fly * 16}deg)`
              opacity = 0
            }
            return (
              <div
                key={`${n}-${k}`}
                className={`absolute inset-0 flex flex-col rounded-[26px] bg-white p-5 shadow-[0_18px_34px_-18px_rgba(14,14,16,.4),0_0_0_1px_#E7E7E4] ${top ? "sj-card" : ""}`}
                style={{ transform, opacity, zIndex: 3 - k, transition: snap ? "none" : EASE }}
                onPointerDown={(e) => {
                  if (!top || fly) return
                  const el = e.currentTarget
                  drag.current = { x: e.clientX, dx: 0, el }
                  el.style.transition = "none"
                  setDemo(false)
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
                <span data-st="y" className="absolute right-4 top-4 rotate-[8deg] rounded-[10px] border-2 border-sj-green bg-sj-green-bg px-2.5 text-sm font-bold text-sj-green opacity-0">
                  Interested
                </span>
                <span data-st="n" className="absolute left-4 top-4 -rotate-[8deg] rounded-[10px] border-2 border-[#C2412A] bg-[#FFEDE3] px-2.5 text-sm font-bold text-[#C2412A] opacity-0">
                  Pass
                </span>
                <span className="mt-[26px] text-[13px] text-sj-muted">{job.meta}</span>
                <span className="mb-1 mt-2 font-display text-[18px] font-semibold tracking-[-0.02em]">{job.title}</span>
                <span className="text-[13px] leading-normal text-sj-muted">
                  {job.co}
                  <br />
                  {job.where}
                </span>
                <span className="my-3 flex flex-wrap gap-1.5">
                  {job.tags.map((t) => (
                    <span key={t} className="rounded-full bg-sj-lav px-3 py-[3px] text-xs font-semibold text-sj-violet-deep">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="mt-auto text-sm font-semibold">{job.foot}</span>
              </div>
            )
          })}
        </div>
        <div className="absolute bottom-[7%] left-0 right-0 flex justify-center gap-[22px]">
          <button
            type="button"
            onClick={() => fling(-1)}
            aria-label="Pass"
            className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[#E5583A] shadow-[0_8px_18px_-8px_rgba(14,14,16,.4)] transition-transform hover:scale-105"
          >
            <X className="h-5 w-5" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={() => fling(1)}
            aria-label="Show interest"
            className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white text-[#12A06E] shadow-[0_8px_18px_-8px_rgba(14,14,16,.4)] transition-transform hover:scale-105"
          >
            <Check className="h-[22px] w-[22px]" strokeWidth={3} />
          </button>
        </div>
        <div
          role="status"
          className="pointer-events-none absolute bottom-[calc(7%+72px)] left-1/2 z-[6] flex w-max max-w-[88%] items-center gap-2.5 rounded-[18px] border border-white bg-white/90 px-3.5 py-2 text-[13px] shadow-[0_14px_30px_-14px_rgba(14,14,16,.4)] transition-[opacity,transform] duration-400"
          style={{ opacity: chip ? 1 : 0, transform: `translate(-50%, ${chip ? "0px" : "14px"})` }}
        >
          <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-sj-lime font-bold">✓</span>
          <span>
            <b>Application sent</b>
            <span className="block text-sj-muted">{chip ?? ""}</span>
          </span>
        </div>
        {/* Pointing hand that shows the swipe until the visitor takes over */}
        <div
          aria-hidden
          className="sj-hand pointer-events-none absolute left-[calc(50%-21px)] top-[230px] z-[8] h-16 w-16 opacity-0 [filter:drop-shadow(0_8px_10px_rgba(14,14,16,.3))]"
        >
          <Pointer className="h-16 w-16 fill-white text-sj-ink" strokeWidth={1.4} />
        </div>
      </div>
      <p className="m-0 flex items-center gap-2.5 text-sm text-sj-muted">
        <span className="sj-nudge inline-block">←</span>Try it: drag the card left or right, or tap ✕ and ✓
        <span className="sj-nudge inline-block [animation-direction:reverse]">→</span>
      </p>
    </div>
  )
}
