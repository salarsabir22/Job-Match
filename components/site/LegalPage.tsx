import Link from "next/link"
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
      <section className="border-b border-[#EEEEEB] bg-sj-page">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 pb-14 pt-16 sm:px-8 sm:pt-20">
          <span className="text-sm font-semibold text-sj-violet-deep">Legal</span>
          <h1 className="m-0 font-display text-[44px] font-bold leading-none tracking-[-0.045em] sm:text-[60px]">{title}</h1>
          <p className="m-0 max-w-[720px] text-lg leading-relaxed text-sj-ink-2">{intro}</p>
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-sj-muted">
            <span>Last updated {updated}</span>
            <span aria-hidden>·</span>
            <Link href={other.href} className="font-semibold text-sj-ink hover:text-sj-violet-deep">
              {other.label}
            </Link>
          </div>
        </div>
      </section>
      <div className="mx-auto flex max-w-[1240px] items-start gap-14 px-5 py-14 sm:px-8">
        <nav
          aria-label="On this page"
          className="sticky top-6 hidden w-[240px] shrink-0 flex-col border-l-2 border-[#EEEEEB] pl-4 lg:flex"
        >
          <span className="pb-2 text-[13px] font-bold">On this page</span>
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="py-1.5 text-sm text-sj-muted hover:text-sj-ink">
              {i + 1}. {s.heading}
            </a>
          ))}
        </nav>
        <article className="flex min-w-0 max-w-[760px] flex-1 flex-col gap-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-6 flex-col gap-3.5 pt-2">
              <h2 className="m-0 font-display text-[26px] font-bold tracking-[-0.02em]">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="m-0 text-base leading-[1.7] text-sj-ink-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <div className="flex flex-col gap-1.5 rounded-[22px] bg-sj-lav p-7">
            <span className="text-lg font-bold">Questions?</span>
            <span className="text-[15px] text-sj-ink-2">
              {contact.label}{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-sj-violet-deep">
                {contact.email}
              </a>
              . Support:{" "}
              <a href="mailto:hello@swypejobs.app" className="font-semibold text-sj-violet-deep">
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
