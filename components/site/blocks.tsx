import Link from "next/link"
import { Check, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/* ─── Layout ─────────────────────────────────────────────────────── */

export type BandTone = "hero" | "violet" | "lav" | "sand" | "lime"

const BAND_BG: Record<BandTone, string> = {
  hero: "bg-[linear-gradient(170deg,#E9E2FF_0%,#F4F0FF_55%,#FBFAFF_100%)] text-sj-ink",
  violet: "bg-[linear-gradient(150deg,#7B5CFF_0%,#5531EC_100%)] text-white",
  lav: "bg-[#EFEAFF] text-sj-ink",
  sand: "bg-[#ECE8E1] text-sj-ink",
  lime: "bg-sj-lime text-sj-ink",
}

/** Full-bleed rounded panel (40px corners, 16px gutter) used for every coloured section. */
export function Band({
  tone,
  children,
  className,
  innerClassName,
  id,
  first,
}: {
  tone: BandTone
  children: React.ReactNode
  className?: string
  innerClassName?: string
  id?: string
  first?: boolean
}) {
  return (
    <section id={id} className={cn("px-2 sm:px-4", first ? "pt-3" : "py-3", className)}>
      <div className={cn("relative mx-auto max-w-[1408px] overflow-hidden rounded-[28px] sm:rounded-[40px]", BAND_BG[tone])}>
        <div className={cn("relative mx-auto flex max-w-[1240px] flex-col gap-11 px-6 py-14 sm:px-14 sm:py-[88px]", innerClassName)}>
          {children}
        </div>
      </div>
    </section>
  )
}

/** Plain (no background) section on the page colour. */
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-14 sm:px-8", className)}>
      {children}
    </section>
  )
}

/* ─── Type ───────────────────────────────────────────────────────── */

export function Eyebrow({ children, tone = "violet" }: { children: React.ReactNode; tone?: "violet" | "lime" }) {
  return (
    <span className={cn("text-sm font-semibold", tone === "lime" ? "text-sj-lime" : "text-sj-violet-deep")}>{children}</span>
  )
}

/** White pill label above a hero title. */
export function HeroTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex w-fit animate-in fade-in slide-in-from-bottom-3 rounded-full border border-sj-lav-line bg-white px-3 py-1.5 text-sm font-semibold text-sj-violet-deep duration-500">
      {children}
    </span>
  )
}

export function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("m-0 font-display text-[30px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[42px]", className)}>
      {children}
    </h2>
  )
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
    <div className={cn("flex max-w-[760px] flex-col gap-3", center && "mx-auto items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <H2>{title}</H2>
      {lede ? <p className="m-0 text-lg text-sj-muted">{lede}</p> : null}
    </div>
  )
}

/* ─── Buttons ────────────────────────────────────────────────────── */

type PillVariant = "dark" | "outline" | "white" | "outline-dark" | "violet"

const PILL: Record<PillVariant, string> = {
  dark: "bg-sj-ink text-white hover:text-white hover:bg-[#27272A]",
  outline: "border border-sj-line-2 bg-white text-sj-ink hover:border-sj-ink",
  white: "bg-white text-sj-ink hover:text-sj-ink hover:bg-white/90",
  "outline-dark": "border border-sj-ink text-sj-ink hover:bg-sj-ink hover:text-white",
  violet: "bg-sj-violet text-white hover:text-white hover:bg-sj-violet-deep",
}

export function PillLink({
  href,
  children,
  variant = "dark",
  size = "md",
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: PillVariant
  size?: "md" | "lg"
  className?: string
}) {
  const cls = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-colors",
    size === "lg" ? "h-12 px-[30px] text-base" : "h-[54px] px-7 text-base",
    PILL[variant],
    className
  )
  if (href.startsWith("mailto:") || href.startsWith("http") || href.startsWith("#")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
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

export function Checklist({ items, tone = "violet" }: { items: string[]; tone?: "violet" | "lime" }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[14px]">
          <Check
            className={cn("mt-0.5 h-[22px] w-[22px] shrink-0", tone === "lime" ? "text-sj-lime" : "text-sj-violet")}
            strokeWidth={2.4}
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

export type PreviewTint = "peach" | "lav" | "sky" | "lime" | "glass"

const TINT: Record<PreviewTint, string> = {
  peach: "bg-[linear-gradient(160deg,#FFEDE3_0%,#FFF8F3_100%)]",
  lav: "bg-[linear-gradient(160deg,#EFEAFF_0%,#F8F6FF_100%)]",
  sky: "bg-[linear-gradient(160deg,#E6EEFF_0%,#F5F8FF_100%)]",
  lime: "bg-[linear-gradient(160deg,#F1FAD6_0%,#FAFDF0_100%)]",
  glass: "bg-white/12",
}

/** Soft tinted panel holding a product preview. */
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
        "flex items-center justify-center overflow-hidden rounded-[28px] border border-[rgba(14,14,16,.05)] p-5 sm:p-9",
        TINT[tint],
        className
      )}
    >
      {children}
    </div>
  )
}

/** Text + checklist on one side, a preview on the other. */
export function Split({
  eyebrow,
  title,
  lede,
  items,
  visual,
  reverse,
}: {
  eyebrow: string
  title: string
  lede?: string
  items?: string[]
  visual: React.ReactNode
  reverse?: boolean
}) {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-16 px-5 py-14 sm:px-8">
      <div className={cn("flex min-w-0 flex-[1_1_360px] flex-col gap-[18px]", reverse && "lg:order-2")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <H2>{title}</H2>
        {lede ? <p className="m-0 text-lg text-sj-muted">{lede}</p> : null}
        {items ? <Checklist items={items} /> : null}
      </div>
      <div className={cn("min-w-0 flex-[1.3_1_520px]", reverse && "lg:order-1")}>{visual}</div>
    </section>
  )
}

export type IconItem = { icon: LucideIcon; title: string; text: string; eyebrow?: string }

/** Grid of icon cards. `surface="white"` for cards on a coloured band. */
export function IconGrid({
  items,
  min = 260,
  surface = "white",
}: {
  items: IconItem[]
  min?: number
  surface?: "white" | "line"
}) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}>
      {items.map(({ icon: Icon, title, text, eyebrow }) => (
        <div
          key={title}
          className={cn(
            "flex flex-col gap-3 rounded-[22px] bg-white p-7",
            surface === "line" ? "border border-sj-line" : "shadow-[0_1px_0_rgba(14,14,16,.04)]"
          )}
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-sj-lav">
            <Icon className="h-[26px] w-[26px] text-sj-violet" strokeWidth={1.8} aria-hidden />
          </span>
          {eyebrow ? <span className="text-[13px] font-semibold text-sj-muted">{eyebrow}</span> : null}
          <span className="text-xl font-bold">{title}</span>
          <span className="text-sm text-sj-muted">{text}</span>
        </div>
      ))}
    </div>
  )
}

export function StatCards({ items }: { items: { big: string; title: string; text: string }[] }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
      {items.map((s) => (
        <div
          key={s.title}
          className="flex flex-col gap-2 rounded-[24px] border border-[#EEEEEB] bg-[#F8F8F6] p-7 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,14,16,.08)]"
        >
          <span className="font-display text-[48px] font-bold leading-none tracking-[-0.05em] text-sj-violet-deep">{s.big}</span>
          <span className="text-xl font-bold">{s.title}</span>
          <span className="text-sm text-sj-muted">{s.text}</span>
        </div>
      ))}
    </div>
  )
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-7" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
      {items.map((s, i) => (
        <div key={s.title} className="flex flex-col gap-2.5">
          <span className="text-[13px] font-bold text-sj-violet">Step {i + 1}</span>
          <span className="font-display text-[22px] font-bold tracking-[-0.03em]">{s.title}</span>
          <span className="text-sm text-sj-muted">{s.text}</span>
        </div>
      ))}
    </div>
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
            "flex flex-col gap-3 rounded-[24px] border p-8",
            p.featured ? "border-sj-violet bg-sj-violet text-white" : "border-sj-line bg-white"
          )}
        >
          <span className={cn("text-base font-bold", p.featured ? "text-white" : "text-sj-ink")}>{p.name}</span>
          <span className="font-display text-[34px] font-bold leading-none tracking-[-0.04em]">{p.price}</span>
          <span className={cn("text-sm", p.featured ? "text-[#E4DDFF]" : "text-sj-muted")}>{p.note}</span>
          <ul className="my-2 flex list-none flex-col gap-2.5 p-0">
            {p.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm">
                <Check className={cn("h-5 w-5 shrink-0", p.featured ? "text-sj-lime" : "text-sj-violet")} strokeWidth={2.4} />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-2">
            <PillLink href={p.cta.href} variant={p.featured ? "white" : "dark"} className="w-full">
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
    <Band tone="sand">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <H2>Questions, answered.</H2>
        <div className="flex flex-col gap-2.5">
          {items.map((f) => (
            <details key={f.q} className="group rounded-[18px] bg-white px-6 py-[22px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-normal text-sj-muted transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="m-0 mt-3 text-base leading-[1.55] text-sj-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  )
}

export function CtaBand({
  title,
  lede,
  actions,
}: {
  title: string
  lede: string
  actions: { href: string; label: string }[]
}) {
  return (
    <Band tone="lime">
      <div className="flex flex-wrap items-center justify-between gap-8">
        <div className="flex max-w-[680px] flex-col gap-3.5">
          <h2 className="m-0 font-display text-[34px] font-bold leading-none tracking-[-0.045em] sm:text-[48px]">{title}</h2>
          <p className="m-0 text-[16px] text-[#27272A]">{lede}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {actions.map((a, i) => (
            <PillLink key={a.label} href={a.href} variant={i === 0 ? "dark" : "outline-dark"}>
              {a.label}
            </PillLink>
          ))}
        </div>
      </div>
    </Band>
  )
}

/** Small floating badge laid over hero previews. */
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
        "absolute z-10 flex items-center gap-2.5 rounded-2xl border border-sj-line bg-white px-3.5 py-2.5 text-sm font-semibold shadow-[0_18px_40px_rgba(14,14,16,.14)]",
        className
      )}
    >
      {icon}
      {children}
    </div>
  )
}

/** Gradient hero used at the top of every marketing page. */
export function PageHero({
  eyebrow,
  title,
  lede,
  actions,
  visual,
  extra,
}: {
  eyebrow: string
  title: React.ReactNode
  lede: string
  actions?: React.ReactNode
  visual?: React.ReactNode
  extra?: React.ReactNode
}) {
  return (
    <Band tone="hero" first innerClassName="flex-row flex-wrap items-center gap-14 py-14 sm:py-16">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <HeroTag>{eyebrow}</HeroTag>
        <h1 className="m-0 animate-in fade-in slide-in-from-bottom-3 font-display text-[38px] font-bold leading-none tracking-[-0.045em] duration-500 sm:text-[56px]">
          {title}
        </h1>
        <p className="m-0 max-w-[540px] animate-in fade-in slide-in-from-bottom-3 text-xl leading-normal text-sj-ink-2 duration-700">
          {lede}
        </p>
        <div className="flex animate-in fade-in slide-in-from-bottom-3 flex-wrap items-center gap-3 duration-700">{actions}</div>
        {extra}
      </div>
      <div className="relative min-w-0 flex-[1.2_1_480px]">{visual}</div>
    </Band>
  )
}

/** Hero preview with two floating chips, as on every audience page. */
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
    <div className="relative px-2 py-8">
      {topChip ? <FloatChip className="-top-1 left-0 sm:-left-4">{topChip}</FloatChip> : null}
      <PreviewPanel tint="glass" className="bg-white">
        {preview}
      </PreviewPanel>
      {bottomChip ? <FloatChip className="-bottom-1 right-0 sm:-right-4">{bottomChip}</FloatChip> : null}
    </div>
  )
}

export function Dot({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full bg-sj-lime text-xs font-bold text-sj-ink", className)}>
      ✓
    </span>
  )
}
