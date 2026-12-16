import Link from "next/link"
import { Check, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/*
 * Marketing building blocks (Dec 2026 redesign v2: field green + marigold).
 * Sections are full-bleed and square. Cards are reserved for real objects
 * (job cards, plans, product screens); lists of features sit on rules instead.
 * Inside a `dark` band, `--tone-*` variables flip muted text and rules.
 */

/* ─── Layout ─────────────────────────────────────────────────────── */

export type BandTone = "hero" | "violet" | "lav" | "sand" | "lime"

const DARK: BandTone[] = ["violet", "lime"]

const BAND_BG: Record<BandTone, string> = {
  hero: "",
  violet: "bg-mk-field text-mk-on-field",
  lime: "bg-mk-field text-mk-on-field",
  lav: "bg-mk-paper-2",
  sand: "bg-mk-paper-2",
}

/** Full-bleed section. `violet`/`lime` are the field-green bands; `lav`/`sand` the quiet grey-green. */
export function Band({
  tone,
  children,
  className,
  innerClassName,
  id,
}: {
  tone: BandTone
  children: React.ReactNode
  className?: string
  innerClassName?: string
  id?: string
  first?: boolean
}) {
  const dark = DARK.includes(tone)
  return (
    <section id={id} className={cn(BAND_BG[tone], dark ? "mk-dark" : "mk-on-light", className)} style={toneVars(dark)}>
      <div className={cn("mx-auto flex max-w-[1200px] flex-col gap-11 px-5 py-16 sm:px-8 sm:py-24", innerClassName)}>{children}</div>
    </section>
  )
}

export function toneVars(dark: boolean): React.CSSProperties {
  return dark
    ? ({ "--tone-muted": "var(--mk-on-field-2)", "--tone-line": "var(--mk-line-field)", "--tone-accent": "var(--mk-marigold)" } as React.CSSProperties)
    : ({ "--tone-muted": "var(--mk-muted)", "--tone-line": "var(--mk-line)", "--tone-accent": "var(--mk-field)" } as React.CSSProperties)
}

/** Plain section on the page colour. */
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section
      id={id}
      className={cn("mk-on-light mx-auto flex max-w-[1200px] flex-col gap-10 px-5 py-16 sm:px-8", className)}
      style={toneVars(false)}
    >
      {children}
    </section>
  )
}

/* ─── Type ───────────────────────────────────────────────────────── */

/** A short context line above a heading. Use only where it adds information. */
export function Eyebrow({ children }: { children: React.ReactNode; tone?: string }) {
  return <span className="text-[15px] font-semibold text-[var(--tone-muted)]">{children}</span>
}

export const h1Cls = "mk-wide m-0 text-[38px] font-extrabold leading-[0.98] sm:text-[58px]"
export const h2Cls = "mk-wide m-0 text-[28px] font-extrabold leading-[1.04] sm:text-[40px]"

export function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn(h2Cls, className)}>{children}</h2>
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  center,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  lede?: string
  center?: boolean
  className?: string
}) {
  return (
    <div className={cn("flex max-w-[780px] flex-col gap-3.5", center && "mx-auto items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <H2>{title}</H2>
      {lede ? <p className="m-0 max-w-[60ch] text-lg leading-relaxed text-[var(--tone-muted)]">{lede}</p> : null}
    </div>
  )
}

/* ─── Buttons ────────────────────────────────────────────────────── */

type PillVariant = "dark" | "outline" | "white" | "outline-dark" | "violet" | "marigold" | "outline-light"

const PILL: Record<PillVariant, string> = {
  dark: "bg-mk-field text-mk-on-field hover:bg-mk-field-2 hover:text-mk-on-field",
  violet: "bg-mk-field text-mk-on-field hover:bg-mk-field-2 hover:text-mk-on-field",
  outline: "border-2 border-mk-ink/80 text-mk-ink hover:border-mk-ink hover:bg-mk-ink hover:text-mk-paper",
  "outline-dark": "border-2 border-mk-ink/80 text-mk-ink hover:border-mk-ink hover:bg-mk-ink hover:text-mk-paper",
  white: "bg-mk-marigold text-mk-ink hover:bg-mk-marigold-2 hover:text-mk-ink",
  marigold: "bg-mk-marigold text-mk-ink hover:bg-mk-marigold-2 hover:text-mk-ink",
  "outline-light": "border-2 border-mk-on-field/60 text-mk-on-field hover:border-mk-on-field hover:bg-mk-on-field hover:text-mk-field",
}

export const pillBase = "inline-flex min-h-12 items-center justify-center rounded-full px-7 text-base font-semibold transition-colors"

export function pillCls(variant: PillVariant = "dark", className?: string) {
  return cn(pillBase, PILL[variant], className)
}

export function PillLink({
  href,
  children,
  variant = "dark",
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: PillVariant
  size?: "md" | "lg"
  className?: string
}) {
  const cls = pillCls(variant, className)
  if (href.startsWith("mailto:") || href.startsWith("http") || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}

/* ─── Pieces ─────────────────────────────────────────────────────── */

export function Checklist({ items }: { items: string[]; tone?: string }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--tone-accent)]" strokeWidth={2.6} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  )
}

export type PreviewTint = "peach" | "lav" | "mint" | "sky" | "lime" | "glass"

/** Flat panel holding a product screen. `glass` sits on field green. */
export function PreviewPanel({
  tint = "lav",
  children,
  className,
}: {
  tint?: PreviewTint
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-[20px] p-5 sm:p-10",
        tint === "glass" ? "bg-mk-field-2" : "bg-mk-paper-2",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Text + checklist on one side, a product screen on the other. */
export function Split({
  title,
  lede,
  items,
  visual,
  reverse,
}: {
  eyebrow?: string
  title: string
  lede?: string
  items?: string[]
  visual: React.ReactNode
  reverse?: boolean
}) {
  return (
    <section
      className="mk-on-light mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-16 gap-y-10 px-5 py-14 sm:px-8"
      style={toneVars(false)}
    >
      <div className={cn("flex min-w-0 flex-[1_1_340px] flex-col gap-5", reverse && "lg:order-2")}>
        <H2>{title}</H2>
        {lede ? <p className="m-0 text-lg text-[var(--tone-muted)]">{lede}</p> : null}
        {items ? <Checklist items={items} /> : null}
      </div>
      <div className={cn("min-w-0 flex-[1.3_1_520px]", reverse && "lg:order-1")}>{visual}</div>
    </section>
  )
}

export type IconItem = { icon: LucideIcon; title: string; text: string; eyebrow?: string }

/** Features on rules: icon, title, one line. No card chrome. */
export function IconGrid({ items, min = 240 }: { items: IconItem[]; min?: number; surface?: "white" | "line" }) {
  return (
    <ul
      className="m-0 grid list-none gap-x-10 gap-y-9 p-0"
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}
    >
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex flex-col gap-2 border-t-2 border-[var(--tone-line)] pt-5">
          <Icon className="mb-1 h-7 w-7 text-[var(--tone-accent)]" strokeWidth={1.8} aria-hidden />
          <span className="text-xl font-bold">{title}</span>
          <span className="text-base leading-relaxed text-[var(--tone-muted)]">{text}</span>
        </li>
      ))}
    </ul>
  )
}

export function StatCards({ items }: { items: { big: string; title: string; text: string }[] }) {
  return (
    <ul className="m-0 grid list-none gap-x-10 gap-y-9 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
      {items.map((s) => (
        <li key={s.title} className="flex flex-col gap-2 border-t-2 border-mk-ink pt-5">
          <span className="mk-wide text-[52px] font-extrabold leading-none">{s.big}</span>
          <span className="mt-2 text-xl font-bold">{s.title}</span>
          <span className="text-base text-[var(--tone-muted)]">{s.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** A real sequence, so it is numbered. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="m-0 grid list-none gap-x-10 gap-y-9 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
      {items.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-2 border-t-2 border-[var(--tone-line)] pt-5">
          <span aria-hidden className="mk-wide text-[44px] font-extrabold leading-none text-[var(--tone-accent)]">
            {i + 1}
          </span>
          <span className="mt-3 text-xl font-bold">{s.title}</span>
          <span className="text-base text-[var(--tone-muted)]">{s.text}</span>
        </li>
      ))}
    </ol>
  )
}

export type Plan = {
  name: string
  price: string
  note: string
  items: string[]
  cta: { href: string; label: string }
  featured?: boolean
}

export function Plans({ plans }: { plans: Plan[] }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
      {plans.map((p) => (
        <div
          key={p.name}
          className={cn(
            "flex flex-col gap-3 rounded-[20px] p-8",
            p.featured ? "bg-mk-field text-mk-on-field" : "border-2 border-mk-line bg-mk-card"
          )}
          style={toneVars(!!p.featured)}
        >
          <span className="text-[15px] font-semibold text-[var(--tone-muted)]">{p.name}</span>
          <span className="mk-wide text-[34px] font-extrabold leading-none">{p.price}</span>
          <span className="text-base text-[var(--tone-muted)]">{p.note}</span>
          <ul className="my-3 flex list-none flex-col gap-2.5 p-0">
            {p.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-base">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--tone-accent)]" strokeWidth={2.6} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-2">
            <PillLink href={p.cta.href} variant={p.featured ? "marigold" : "dark"} className="w-full">
              {p.cta.label}
            </PillLink>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Band tone="hero">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <H2>Questions, answered.</H2>
        <div className="flex flex-col border-t-2 border-mk-ink">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-mk-line py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-normal transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="m-0 mt-2 max-w-[60ch] text-base leading-[1.6] text-mk-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  )
}

/** Closing call to action on field green. */
export function CtaBand({
  title,
  lede,
  actions,
  children,
}: {
  title: string
  lede: string
  actions?: { href: string; label: string }[]
  children?: React.ReactNode
}) {
  return (
    <Band tone="lime" innerClassName="py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className="mk-wide m-0 text-[34px] font-extrabold leading-[0.98] sm:text-[52px]">{title}</h2>
          <p className="m-0 text-lg text-mk-on-field-2">{lede}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {actions?.map((a, i) => (
            <PillLink key={a.label} href={a.href} variant={i === 0 ? "marigold" : "outline-light"}>
              {a.label}
            </PillLink>
          ))}
          {children}
        </div>
      </div>
    </Band>
  )
}

/** Small note laid over a hero screen, like a notification. */
export function FloatChip({
  children,
  className,
  icon,
}: {
  children: React.ReactNode
  className?: string
  icon?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "absolute z-10 flex items-center gap-2.5 rounded-[14px] bg-mk-card px-3.5 py-2.5 text-sm font-semibold text-mk-ink shadow-[0_12px_28px_-12px_rgba(5,30,22,.55)]",
        className
      )}
    >
      {icon}
      {children}
    </div>
  )
}

/** Top of every audience page: title on paper, product screen on a green panel. */
export function PageHero({
  eyebrow,
  title,
  lede,
  actions,
  visual,
  extra,
}: {
  eyebrow?: string
  title: React.ReactNode
  lede: string
  actions: React.ReactNode
  visual: React.ReactNode
  extra?: React.ReactNode
}) {
  return (
    <section className="mk-on-light border-b border-mk-line" style={toneVars(false)}>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-14 gap-y-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-20">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className={h1Cls}>{title}</h1>
          <p className="m-0 max-w-[46ch] text-xl leading-normal text-mk-ink-2">{lede}</p>
          <div className="flex flex-wrap items-center gap-3">{actions}</div>
          {extra}
        </div>
        <div className="relative min-w-0 flex-[1.2_1_480px]">{visual}</div>
      </div>
    </section>
  )
}

/** Hero screen on a field-green panel, with up to two notes. */
export function HeroVisual({
  preview,
  topChip,
  bottomChip,
}: {
  preview: React.ReactNode
  topChip?: React.ReactNode
  bottomChip?: React.ReactNode
}) {
  return (
    <div className="relative">
      {topChip ? <FloatChip className="-top-4 left-3 sm:-left-5">{topChip}</FloatChip> : null}
      <PreviewPanel tint="glass" className="bg-mk-field px-4 py-10 sm:px-10 sm:py-14">
        {preview}
      </PreviewPanel>
      {bottomChip ? <FloatChip className="-bottom-4 right-3 sm:-right-5">{bottomChip}</FloatChip> : null}
    </div>
  )
}

export function Dot({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mk-marigold text-mk-ink", className)}>
      <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
    </span>
  )
}
