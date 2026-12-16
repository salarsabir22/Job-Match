import { BadgeCheck, FileText, Lock, MessageCircleReply } from "lucide-react"
import { Band, CtaBand, H2, IconGrid, PillLink, Section, h1Cls, h2Cls, toneVars } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { ApplicationsPreview, MessagesPreview, PipelinePreview, ReportsPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"
import { SwipeDemo } from "@/components/site/SwipeDemo"

const USUAL = [
  "Find a job in a forwarded email or a WhatsApp group.",
  "Send your CV to an inbox you've never heard from.",
  "Wait. Usually, nothing comes back.",
]

const HERE = [
  "See real jobs, one card at a time, with the company, city and team.",
  "Swipe right to apply. It takes a second.",
  "When the employer swipes back, a chat opens. You always get an answer.",
]

const AUDIENCES = [
  {
    who: "Job seekers",
    title: "Land your first job.",
    text: "Internships and first jobs from verified employers. No connections needed.",
    cta: { href: SITE.seekers, label: "How it works for you" },
  },
  {
    who: "Employers",
    title: "Hire someone starting out.",
    text: "Post free in five minutes. Every applicant arrives with a full profile.",
    cta: { href: SITE.employers, label: "Post a job free" },
  },
  {
    who: "Career centers",
    title: "Get every student hired.",
    text: "Approve every job, run events, and report on placements. Student data stays yours.",
    cta: { href: SITE.centers, label: "Partner with us" },
  },
]

const PLATFORM = [
  { title: "Apply in one swipe.", text: "See every application's status as it changes.", preview: <ApplicationsPreview /> },
  { title: "Shortlisted? Start talking.", text: "Chat and book interviews in the same thread.", preview: <MessagesPreview /> },
  { title: "Hire as a team.", text: "One board for every candidate and every stage.", preview: <PipelinePreview /> },
  { title: "Prove every placement.", text: "Outcome reports for deans and boards.", preview: <ReportsPreview /> },
]

export function HomeLanding() {
  return (
    <MarketingShell active="home">
      {/* Hero: the deck on the violet band is the page's one bold moment. */}
      <section className="mk-dark bg-mk-brand text-mk-on-brand" style={toneVars(true)}>
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-12 gap-y-16 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
            <h1 className={`${h1Cls} sm:text-[68px]`}>
              <span className="mk-line">
                <span>Your first job.</span>
              </span>{" "}
              <span className="mk-line">
                <span>No connections needed.</span>
              </span>
            </h1>
            <p className="mk-fade-in m-0 max-w-[44ch] text-xl leading-normal text-mk-on-brand-2">
              Pakistan&apos;s career network for students and graduates. Swipe to apply to real employers, and chat when they swipe back.
            </p>
            <div className="mk-fade-in mk-delay-2 flex flex-wrap items-center gap-3">
              <PillLink href={SITE.signup} variant="accent">
                Sign up free
              </PillLink>
              <PillLink href={SITE.employers} variant="outline-light">
                I&apos;m hiring
              </PillLink>
            </div>
          </div>
          <div className="flex min-w-0 flex-[0_1_420px] justify-center">
            <SwipeDemo />
          </div>
        </div>
      </section>

      {/* The problem, as the two sequences it really is. */}
      <Section className="gap-14 py-20 sm:py-28">
        <H2 className="max-w-[18ch] sm:text-[48px]">Opportunity should depend on talent, not connections.</H2>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h3 className="m-0 text-xl font-bold text-mk-muted">The usual way</h3>
            <ol className="m-0 flex list-none flex-col p-0">
              {USUAL.map((t, i) => (
                <li key={t} className="flex gap-5 border-t-2 border-mk-line py-5 text-lg text-mk-muted">
                  <span aria-hidden className="mk-wide w-6 shrink-0 font-extrabold">
                    {i + 1}
                  </span>
                  <span className="mk-strike">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-5">
            <h3 className="m-0 text-xl font-bold">On swypejobs</h3>
            <ol className="m-0 flex list-none flex-col p-0">
              {HERE.map((t, i) => (
                <li key={t} className="flex gap-5 border-t-2 border-mk-ink py-5 text-lg">
                  <span aria-hidden className="mk-wide w-6 shrink-0 font-extrabold text-mk-brand">
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Who it's for: three rows, not three cards. */}
      <Band tone="sand" innerClassName="gap-10">
        <H2>One network for everyone in early hiring.</H2>
        <ul className="m-0 flex list-none flex-col p-0">
          {AUDIENCES.map((a) => (
            <li
              key={a.who}
              className="grid items-center gap-x-10 gap-y-3 border-t-2 border-mk-ink py-8 md:grid-cols-[180px_1fr_auto]"
            >
              <span className="text-base font-semibold text-mk-muted">{a.who}</span>
              <span className="flex flex-col gap-2">
                <span className={`${h2Cls} text-[26px] sm:text-[32px]`}>{a.title}</span>
                <span className="max-w-[56ch] text-lg text-mk-ink-2">{a.text}</span>
              </span>
              <PillLink href={a.cta.href} variant="outline" className="justify-self-start md:justify-self-end">
                {a.cta.label}
              </PillLink>
            </li>
          ))}
        </ul>
      </Band>

      {/* The product. */}
      <Section className="gap-12 py-20 sm:py-28">
        <H2 className="max-w-[20ch]">Everything early hiring needs. Nothing it doesn&apos;t.</H2>
        <div className="grid gap-x-8 gap-y-14" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))" }}>
          {PLATFORM.map((p) => (
            <div key={p.title} className="flex flex-col gap-5">
              <div aria-hidden className="flex h-[280px] items-start justify-end overflow-clip rounded-[20px] bg-mk-paper-2 pl-8 pt-8 sm:h-[330px] sm:pl-12 sm:pt-12">
                <div className="mk-surface pointer-events-none w-full max-w-[500px]">{p.preview}</div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="mk-wide m-0 text-2xl font-extrabold">{p.title}</h3>
                <p className="m-0 text-lg text-mk-muted">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* The standard. */}
      <Band tone="sand">
        <H2>Real jobs. Real people. Real answers.</H2>
        <IconGrid
          items={[
            { icon: BadgeCheck, title: "Verified employers", text: "We check every company before it can post." },
            { icon: FileText, title: "Clear details", text: "Company, city and team on every job." },
            { icon: Lock, title: "Private by default", text: "You decide what employers see." },
            { icon: MessageCircleReply, title: "Answers, not silence", text: "Every application gets a reply." },
          ]}
        />
      </Band>

      <CtaBand
        title="Your career starts here."
        lede="Always free for job seekers."
        actions={[
          { href: SITE.signup, label: "Sign up free" },
          { href: SITE.employers, label: "I'm hiring" },
        ]}
      />
    </MarketingShell>
  )
}
