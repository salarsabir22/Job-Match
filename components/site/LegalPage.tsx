import Link from "next/link"
import { h1Cls } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"

export type LegalSection = { id: string; heading: string; paragraphs: string[] }

/** Privacy and Terms layout: hero, sticky "On this page" index, numbered sections. */
export function LegalPage({
  title,
  intro,
  updated,
  other,
  sections,
  contact,
}: {
  title: string
  intro: string
  updated: string
  other: { href: string; label: string }
  sections: LegalSection[]
  contact: { label: string; email: string }
}) {
  return (
    <MarketingShell>
      <section className="mk-on-light border-b border-mk-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
          <h1 className={h1Cls}>{title}</h1>
          <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-mk-ink-2">{intro}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-mk-muted">
            <span>Last updated {updated}</span>
            <Link href={other.href} className="font-semibold text-mk-ink underline decoration-mk-line decoration-2 underline-offset-4 hover:decoration-mk-ink">
              {other.label}
            </Link>
          </div>
        </div>
      </section>
      <details className="mk-on-light group mx-5 mt-8 rounded-[16px] border border-mk-line sm:mx-8 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-[15px] font-bold [&::-webkit-details-marker]:hidden">
          On this page
          <span aria-hidden className="text-mk-muted transition-transform group-open:rotate-45">+</span>
        </summary>
        <nav aria-label="On this page" className="flex flex-col border-t border-mk-line px-4 py-2">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="flex min-h-11 items-center text-[15px] text-mk-muted hover:text-mk-ink">
              {i + 1}. {s.heading}
            </a>
          ))}
        </nav>
      </details>
      <div className="mk-on-light mx-auto flex max-w-[1200px] items-start gap-14 px-5 py-14 sm:px-8">
        <nav
          aria-label="On this page"
          className="sticky top-24 hidden w-[240px] shrink-0 flex-col border-l-2 border-mk-line pl-4 lg:flex"
        >
          <span className="pb-2 text-[15px] font-bold">On this page</span>
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="py-1.5 text-[15px] text-mk-muted hover:text-mk-ink">
              {i + 1}. {s.heading}
            </a>
          ))}
        </nav>
        <article className="flex min-w-0 max-w-[760px] flex-1 flex-col gap-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3.5 pt-2">
              <h2 className="mk-wide m-0 text-[22px] font-extrabold">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="m-0 max-w-[68ch] text-[17px] leading-[1.7] text-mk-ink-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <div className="flex flex-col gap-1.5 border-t-2 border-mk-ink pt-6">
            <span className="text-lg font-bold">Questions?</span>
            <span className="text-base text-mk-ink-2">
              {contact.label}{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-mk-ink underline decoration-mk-accent-2 decoration-2 underline-offset-4">
                {contact.email}
              </a>
              . Support:{" "}
              <a href="mailto:hello@swypejobs.app" className="font-semibold text-mk-ink underline decoration-mk-accent-2 decoration-2 underline-offset-4">
                hello@swypejobs.app
              </a>
              .
            </span>
          </div>
        </article>
      </div>
    </MarketingShell>
  )
}
