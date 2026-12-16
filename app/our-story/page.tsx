import type { Metadata } from "next"
import Image from "next/image"
import { Linkedin, Quote } from "lucide-react"
import { Band, CtaBand, H2, Section, h1Cls } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "Our story — SwypeJobs",
  description: "Talent should get hired. Why we're building a fair way in for every student and graduate in Pakistan.",
  alternates: { canonical: "/our-story" },
}

const FOUNDERS = [
  {
    name: "Shozab Jawwad",
    role: "CEO and Co-founder",
    photo: "/team/shozab-jawwad.png",
    bio: "Talks to students, employers and career centers every week. Went through the job hunt he’s now fixing.",
    linkedin: "https://www.linkedin.com/in/shozab-j-kikerya-ba5460228/",
    email: "shozab@swypejobs.app",
  },
  {
    name: "Salar Sabir",
    role: "CTO and Co-founder",
    photo: "/team/salar-sabir.png",
    bio: "Builds the app, the matching behind every swipe, and the security that keeps student data safe.",
    linkedin: "https://www.linkedin.com/in/salar-sabir-faiz-698714221",
    email: "salar@swypejobs.app",
  },
]

/** Principles on rules. Not numbered: they are not a sequence. */
function Principles({ items }: { items: [string, string][] }) {
  return (
    <ul className="m-0 grid list-none gap-x-10 gap-y-9 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
      {items.map(([title, text]) => (
        <li key={title} className="flex flex-col gap-2 border-t-2 border-[var(--tone-line)] pt-5">
          <span className="text-xl font-bold">{title}</span>
          <span className="text-base leading-relaxed text-[var(--tone-muted)]">{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function OurStoryPage() {
  return (
    <MarketingShell active="team">
      <section className="mk-on-light border-b border-mk-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-x-14 gap-y-10 px-5 pb-16 pt-14 sm:px-8 sm:pt-24">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <h1 className={`${h1Cls} sm:text-[72px]`}>Talent should get hired.</h1>
            <p className="m-0 max-w-[48ch] text-xl leading-normal text-mk-ink-2">
              Too many good people in Pakistan apply and never hear back. We’re building a fair way in for every student and graduate.
            </p>
          </div>
          <div className="flex">
            {FOUNDERS.map((f, i) => (
              <Image
                key={f.name}
                src={f.photo}
                alt={f.name}
                width={200}
                height={200}
                priority
                className="h-[130px] w-[130px] rounded-full border-[6px] border-mk-paper bg-mk-paper-2 object-cover sm:h-[180px] sm:w-[180px]"
                style={{ marginLeft: i ? -30 : 0 }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] px-6 pb-[72px] pt-14">
        <blockquote className="m-0 flex flex-col gap-[22px]">
          <Quote className="h-10 w-10 text-mk-accent-2" aria-hidden />
          <p className="mk-wide m-0 text-[22px] font-bold leading-[1.3] sm:text-[28px]">
            “When I was looking for my first job, I sent my CV to every email I could find. Most never wrote back. The people who got
            in usually knew someone. That isn’t fair.”
          </p>
          <footer className="text-base text-mk-muted">Shozab Jawwad, CEO and Co-founder</footer>
        </blockquote>
      </section>

      <section className="mx-auto flex max-w-[820px] flex-col gap-[22px] px-6 pb-[72px]">
        <H2>
          How it started.
        </H2>
        {[
          "We kept hearing the same story from friends. Hundreds of applications, a few replies, and a lot of guessing. Jobs were shared in forwarded emails and WhatsApp groups. If you didn’t know someone, you were often left out.",
          "So we went to the people who see this every day: the heads of university career centers. We asked how jobs reach their students today. Almost every answer was the same. Email chains, spreadsheets and groups. Nobody could see what was working.",
          "We built SwypeJobs around what they told us. Real jobs, shown one at a time. One swipe to apply. A chat only when both sides want to talk.",
          "Then we tested it with 20 candidates and 5 recruiters. Everyone loved it. Candidates liked always knowing where they stood. Recruiters liked that every applicant had picked their job.",
          "In 2027, we open SwypeJobs to everyone.",
        ].map((p) => (
          <p key={p.slice(0, 20)} className="m-0 max-w-[66ch] text-lg leading-[1.7] text-mk-ink-2">
            {p}
          </p>
        ))}
      </section>

      <Band tone="violet">
        <div className="flex max-w-[960px] flex-col gap-6">
          <span className="text-[15px] font-semibold text-mk-accent">Our mission</span>
          <p className="mk-wide m-0 text-[26px] font-extrabold leading-[1.12] sm:text-[40px]">
            Give every early-career person in Pakistan a fair shot. Real jobs, clear details and an answer every time.{" "}
            Nobody left on read.
          </p>
          <span className="text-base text-mk-on-brand-2">Shozab Jawwad and Salar Sabir, co-founders, Karachi</span>
        </div>
      </Band>

      <Section className="pt-24">
        <H2>
          Three things we don’t compromise on.
        </H2>
        <Principles
          items={[
            ["Student data first", "We never sell it. Students decide what employers see, and universities own their data."],
            ["Real jobs only", "Every employer is checked. No fake posts, no fees for applying."],
            ["No cold messages", "Chat opens only when both sides say yes. Nobody can message you first."],
          ]}
        />
      </Section>

      <Section>
        <H2>
          The people behind it.
        </H2>
        <div className="grid gap-x-10 gap-y-10" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))" }}>
          {FOUNDERS.map((f) => (
            <div key={f.name} className="flex flex-wrap items-start gap-6 border-t-2 border-mk-ink pt-7">
              <Image src={f.photo} alt={f.name} width={120} height={120} className="h-[120px] w-[120px] rounded-full bg-mk-paper-2 object-cover" />
              <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-2">
                <span className="mk-wide text-2xl font-extrabold">{f.name}</span>
                <span className="text-base font-semibold text-mk-ink-2">{f.role}</span>
                <span className="max-w-[52ch] text-base leading-relaxed text-mk-muted">{f.bio}</span>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                  <a href={f.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-mk-ink underline decoration-mk-line decoration-2 underline-offset-4 hover:decoration-mk-ink">
                    <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href={`mailto:${f.email}`} className="inline-flex min-h-8 items-center text-mk-ink-2 underline decoration-mk-line decoration-2 underline-offset-4 hover:decoration-mk-ink">
                    {f.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Band tone="lav">
        <H2>
          How we think about it.
        </H2>
        <Principles
          items={[
            ["Built with career centers", "We design with the people who help students every day, not just for them."],
            ["Made for Pakistan", "Built around how hiring really works here: email, WhatsApp, campus fairs and all."],
            ["Show the work", "We share real numbers when we have them. No inflated claims."],
          ]}
        />
      </Band>

      <Section className="py-20">
        <div className="flex flex-col gap-3">
          <H2>
            Where we’re going.
          </H2>
          <p className="m-0 text-lg text-mk-muted">These are goals, not results. We’ll share real numbers as we reach them.</p>
        </div>
        <ol className="m-0 grid list-none gap-x-10 gap-y-9 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
          {[
            ["2027", "Launch", "5,000", "candidates on SwypeJobs in our launch year."],
            ["2028", "", "15,000", "candidates, with more career centers joining."],
            ["By 2030", "", "50,000", "candidates across Pakistan."],
          ].map(([year, tag, big, text]) => (
            <li key={year} className="flex flex-col gap-3 border-t-2 border-mk-ink pt-5">
              <span className="flex items-center gap-2">
                <span className="text-base font-bold">{year}</span>
                {tag ? <span className="rounded-full bg-mk-accent px-2.5 py-0.5 text-sm font-bold">{tag}</span> : null}
              </span>
              <span className="mk-wide text-[52px] font-extrabold leading-none">{big}</span>
              <span className="text-base text-mk-muted">{text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Be part of what’s next."
        lede="We read every email ourselves. Say hello."
        actions={[
          { href: SITE.signup, label: "Sign up free" },
          { href: "mailto:shozab@swypejobs.app", label: "Email Shozab" },
          { href: "mailto:salar@swypejobs.app", label: "Email Salar" },
        ]}
      />
    </MarketingShell>
  )
}
