"use client"

import { useEffect, useRef, useState } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion"
import { Check, X } from "lucide-react"

const JOBS = [
  { kind: "Internship", city: "Lahore", title: "Engineering intern", co: "Indus Systems", where: "Hybrid, summer 2026", tags: ["TypeScript", "APIs"], foot: "PKR 80–120k a month" },
  { kind: "Entry level", city: "Remote", title: "Data analyst", co: "Sahil Apps", where: "Remote, starts January", tags: ["SQL", "Dashboards"], foot: "Data and analytics team" },
  { kind: "Internship", city: "Remote", title: "Product design intern", co: "Pixelhaus", where: "Remote, summer 2026", tags: ["Figma", "Research"], foot: "PKR 60–90k a month" },
  { kind: "Graduate programme", city: "Karachi", title: "Management trainee", co: "Kinara Consumer", where: "On-site, 12 months", tags: ["Excel", "Communication"], foot: "Supply chain team" },
  { kind: "Internship", city: "Karachi", title: "Marketing intern", co: "Arzoo Retail", where: "Hybrid, 3 months", tags: ["Canva", "Social media"], foot: "Brand marketing team" },
]

/** Where each depth sits: the cards underneath lie slightly askew, like a stack on a table. */
const SLOT = [
  { x: 0, y: 0, rotate: 0 },
  { x: 10, y: 12, rotate: 3 },
  { x: -12, y: 20, rotate: -4 },
]
const SPRING = { type: "spring", stiffness: 320, damping: 30 } as const
/** A throw counts when it travels far enough or leaves the hand fast enough. */
const THROW_DISTANCE = 100
const THROW_SPEED = 600

type Fling = { dir: 1 | -1; id: number }

function JobCard({
  job,
  depth,
  fling,
  hint,
  dealing,
  onThrow,
  onGone,
  onTouch,
}: {
  job: (typeof JOBS)[number]
  depth: number
  fling: Fling | null
  hint: boolean
  dealing: boolean
  onThrow: (dir: 1 | -1) => void
  onGone: () => void
  onTouch: () => void
}) {
  const top = depth === 0
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-220, 220], [-18, 18])
  const yes = useTransform(x, [20, THROW_DISTANCE], [0, 1])
  const no = useTransform(x, [-THROW_DISTANCE, -20], [1, 0])
  // Fixed at mount: cards on the table at load are dealt; later ones slide in. Switching
  // the class later would restart the animation and flash the card.
  const [entry] = useState(() =>
    dealing ? { cls: "mk-deal", delay: `${0.15 + (2 - depth) * 0.13}s` } : { cls: "mk-card-in", delay: undefined }
  )

  // Leave the table in the thrown direction, then hand over to the next card.
  useEffect(() => {
    if (!top || !fling) return
    const c = animate(x, fling.dir * 620, { duration: reduce ? 0.16 : 0.36, ease: [0.4, 0, 1, 1] })
    c.then(onGone)
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per throw
  }, [fling?.id, top])

  // One nudge after the deal, until the visitor touches the deck.
  useEffect(() => {
    if (!top || !hint || reduce) return
    const c = animate(x, [0, 72, 0], { duration: 1.3, delay: 1.9, ease: "easeInOut", times: [0, 0.45, 1] })
    return () => c.stop()
  }, [top, hint, reduce, x])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info
    if (Math.abs(offset.x) > THROW_DISTANCE || Math.abs(velocity.x) > THROW_SPEED) {
      onThrow(offset.x + velocity.x * 0.1 > 0 ? 1 : -1)
    } else {
      animate(x, 0, SPRING)
    }
  }

  return (
    <motion.div
      aria-hidden={!top}
      initial={false}
      animate={SLOT[depth]}
      transition={SPRING}
      className={`absolute inset-0 ${entry.cls}`}
      style={{ zIndex: 3 - depth, animationDelay: entry.delay }}
    >
      <motion.div
        drag={top && !fling ? "x" : false}
        dragMomentum={false}
        onPointerDown={top ? onTouch : undefined}
        onDragEnd={onDragEnd}
        style={{ x, rotate }}
        className={`flex h-full flex-col rounded-[20px] bg-mk-card p-6 text-mk-ink shadow-[0_24px_40px_-24px_rgba(0,0,0,.6)] ${top ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        <motion.span
          style={{ opacity: yes }}
          className="mk-wide absolute right-5 top-5 rotate-[10deg] rounded-md border-[3px] border-mk-brand px-2 py-0.5 text-sm font-extrabold text-mk-brand"
        >
          Interested
        </motion.span>
        <motion.span
          style={{ opacity: no }}
          className="mk-wide absolute left-5 top-5 -rotate-[10deg] rounded-md border-[3px] border-mk-coral px-2 py-0.5 text-sm font-extrabold text-mk-coral"
        >
          Pass
        </motion.span>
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
      </motion.div>
    </motion.div>
  )
}

/** The home hero: a stack of job cards visitors can throw, click, or drive with the arrow keys. */
export function SwipeDemo() {
  const [n, setN] = useState(0)
  const [sent, setSent] = useState(0)
  const [fling, setFling] = useState<Fling | null>(null)
  const [match, setMatch] = useState<{ id: number; text: string } | null>(null)
  const [hint, setHint] = useState(true)
  const [dealing, setDealing] = useState(true)
  const ids = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const list = timers.current
    list.push(window.setTimeout(() => setDealing(false), 1500))
    return () => list.forEach((t) => window.clearTimeout(t))
  }, [])

  const throwCard = (dir: 1 | -1) => {
    if (fling) return
    const job = JOBS[n % JOBS.length]
    const id = ++ids.current
    setHint(false)
    setFling({ dir, id })
    if (dir > 0) {
      const nextSent = sent + 1
      setSent(nextSent)
      setMatch({ id, text: nextSent >= 3 ? "That's 3. Sign up to send real ones." : `Sent to ${job.co}` })
      timers.current.push(window.setTimeout(() => setMatch((m) => (m?.id === id ? null : m)), 2600))
    }
  }

  const next = () => {
    setN((v) => v + 1)
    setFling(null)
  }

  return (
    <div className="flex flex-col items-center gap-7">
      <div
        tabIndex={0}
        role="group"
        aria-roledescription="job card stack"
        aria-label="Sample job cards. Drag or throw a card, or press the left arrow to pass and the right arrow to show interest."
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault()
            throwCard(e.key === "ArrowRight" ? 1 : -1)
          }
        }}
        className="relative h-[400px] w-[min(330px,82vw)] select-none rounded-[22px]"
      >
        {[2, 1, 0].map((depth) => {
          const index = n + depth
          return (
            <JobCard
              key={index}
              job={JOBS[index % JOBS.length]}
              depth={depth}
              fling={depth === 0 ? fling : null}
              hint={hint}
              dealing={dealing}
              onThrow={throwCard}
              onGone={next}
              onTouch={() => setHint(false)}
            />
          )
        })}

        <div role="status" className="pointer-events-none absolute -bottom-6 left-1/2 z-10 w-max max-w-[110%]">
          {match ? (
            <span
              key={match.id}
              className="mk-match flex items-center gap-2.5 rounded-[14px] bg-mk-accent px-4 py-2.5 text-mk-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,.6)]"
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

      <div className="mk-fade-in mk-delay-3 mt-4 flex items-center gap-6">
        <button
          type="button"
          onClick={() => throwCard(-1)}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-mk-on-brand/50 text-mk-on-brand transition-[background-color,border-color,scale] duration-150 hover:border-mk-coral hover:bg-mk-coral active:scale-90"
        >
          <X className="h-6 w-6" strokeWidth={3} aria-hidden />
          <span className="sr-only">Pass</span>
        </button>
        <span key={sent} className={`min-w-[72px] text-center text-sm font-semibold text-mk-on-brand-2 ${sent ? "mk-pop" : ""}`}>
          {sent} sent
        </span>
        <button
          type="button"
          onClick={() => throwCard(1)}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-mk-accent text-mk-ink transition-[background-color,scale] duration-150 hover:bg-mk-accent-2 active:scale-90"
        >
          <Check className="h-7 w-7" strokeWidth={3} aria-hidden />
          <span className="sr-only">Show interest</span>
        </button>
      </div>
      <p className="mk-fade-in mk-delay-3 m-0 text-center text-[15px] text-mk-on-brand-2">Try it: drag the top card, or use the buttons.</p>
    </div>
  )
}
