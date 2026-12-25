import Link from "next/link"
import { MarketingShell } from "@/components/site/MarketingShell"
import { CONTACT_ADDRESS, emailLink } from "@/components/site/site-links"

export type LegalSection = { id: string; heading: string; paragraphs: string[] }

/** The Terms already number their headings; only add a number where there is none (DEV-83). */
function numbered(heading: string, index: number) {
  return /^\d+\.\s/.test(heading) ? heading : `${index + 1}. ${heading}`
}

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
      <section className="border-b border-[#EEEEEB] bg-[#F8F8F6]">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-4 px-5 pb-14 pt-14 sm:px-8 sm:pt-[72px]">
          <span className="text-sm font-semibold text-sj-violet-deep">Legal</span>
          <h1 className="m-0 font-display text-[38px] font-bold leading-none tracking-[-0.045em] sm:text-[52px]">{title}</h1>
          <p className="m-0 max-w-[680px] text-lg leading-relaxed text-sj-ink-2">{intro}</p>
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-sj-muted">
            <span>Last updated {updated}</span>
            <span aria-hidden>·</span>
            <Link href={other.href} className="font-semibold text-sj-ink hover:text-sj-violet-deep">
              {other.label}
            </Link>
          </div>
        </div>
      </section>
      <div className="mx-auto flex max-w-[1040px] items-start gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-[104px]">
        <nav
          aria-label="On this page"
          className="sticky top-6 hidden w-[240px] shrink-0 flex-col border-l-2 border-[#EEEEEB] pl-4 lg:flex"
        >
          <span className="pb-2 text-[13px] font-bold">On this page</span>
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="py-1.5 text-sm text-sj-muted hover:text-sj-ink">
              {numbered(s.heading, i)}
            </a>
          ))}
        </nav>
        <article className="flex min-w-0 flex-1 flex-col gap-9">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-6 flex-col gap-3.5 pt-2">
              <h2 className="m-0 font-display text-[22px] font-bold tracking-[-0.02em]">
                {numbered(s.heading, i)}
              </h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="m-0 text-base leading-[1.7] text-sj-ink-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <div className="flex flex-col gap-1.5 rounded-[20px] border border-sj-line bg-[#F8F8F6] p-[26px]">
            <span className="text-lg font-bold">Questions?</span>
            <span className="text-sm text-sj-ink-2">
              {contact.label}{" "}
              <a href={emailLink(contact.email)} target="_blank" rel="noopener noreferrer" className="font-semibold text-sj-violet-deep">
                {contact.email}
              </a>
              . Support:{" "}
              <a href={emailLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-sj-violet-deep">
                {CONTACT_ADDRESS}
              </a>
              .
            </span>
          </div>
        </article>
      </div>
    </MarketingShell>
  )
}
