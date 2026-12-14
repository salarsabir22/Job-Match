import type { Metadata } from "next"
import Image from "next/image"
import { Linkedin, Quote } from "lucide-react"
import { Band, PillLink, Section } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "Our story — SwypeJobs",
  description: "Talent should get hired. Why we're building a fair way in for every student and graduate in Pakistan.",
  alternates: { canonical: "/our-story" },
}

const Em = ({ children, lime }: { children: React.ReactNode; lime?: boolean }) => (
  <em className={lime ? "italic text-sj-lime" : "italic text-sj-violet"}>{children}</em>
)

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

function Numbered({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
      {items.map(([title, text], i) => (
        <div key={title} className="flex flex-col gap-3 rounded-[22px] border border-sj-line bg-white p-7">
          <span className="font-display text-[15px] font-bold text-sj-violet">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-xl font-bold">{title}</span>
          <span className="text-[15px] leading-relaxed text-sj-muted">{text}</span>
        </div>
      ))}
    </div>
  )
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="m-0 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[48px]">{children}</h2>
)

export default function OurStoryPage() {
  return (
    <MarketingShell active="team">
      <Band tone="hero" first innerClassName="max-w-[900px] items-center gap-6 px-6 pb-12 pt-16 text-center sm:pt-24">
        <span className="text-sm font-semibold text-sj-violet-deep">Our story</span>
        <h1 className="m-0 font-display text-[48px] font-bold leading-none tracking-[-0.045em] sm:text-[76px]">
          Talent should <Em>get hired.</Em>
        </h1>
        <p className="m-0 max-w-[640px] text-xl leading-normal text-sj-ink-2">
          Too many good people in Pakistan apply and never hear back. We’re building a fair way in for every student and graduate.
        </p>
        <div className="flex pt-4">
          {FOUNDERS.map((f, i) => (
            <Image
              key={f.name}
              src={f.photo}
              alt={f.name}
              width={200}
              height={200}
              priority
              className="h-[140px] w-[140px] rounded-full border-[6px] border-white shadow-[0_20px_40px_rgba(14,14,16,.12)] sm:h-[200px] sm:w-[200px]"
              style={{ marginLeft: i ? -36 : 0 }}
            />
          ))}
        </div>
      </Band>

      <section className="mx-auto max-w-[820px] px-6 pb-[72px] pt-14">
        <blockquote className="m-0 flex flex-col gap-[22px]">
          <Quote className="h-10 w-10 text-sj-violet" aria-hidden />
          <p className="m-0 font-display text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] sm:text-[32px]">
            “When I was looking for my first job, I sent my CV to every email I could find. Most never wrote back. The people who got
            in usually knew someone. <Em>That isn’t fair.</Em>”
          </p>
          <footer className="text-base text-sj-muted">Shozab Jawwad, CEO and Co-founder</footer>
        </blockquote>
      </section>

      <section className="mx-auto flex max-w-[820px] flex-col gap-[22px] px-6 pb-[72px]">
        <H2>
          How it <Em>started.</Em>
        </H2>
        {[
          "We kept hearing the same story from friends. Hundreds of applications, a few replies, and a lot of guessing. Jobs were shared in forwarded emails and WhatsApp groups. If you didn’t know someone, you were often left out.",
          "So we went to the people who see this every day: the heads of university career centers. We asked how jobs reach their students today. Almost every answer was the same. Email chains, spreadsheets and groups. Nobody could see what was working.",
          "We built SwypeJobs around what they told us. Real jobs, shown one at a time. One swipe to apply. A chat only when both sides want to talk.",
          "Then we tested it with 20 candidates and 5 recruiters. Everyone loved it. Candidates liked always knowing where they stood. Recruiters liked that every applicant had picked their job.",
          "In 2027, we open SwypeJobs to everyone.",
        ].map((p) => (
          <p key={p.slice(0, 20)} className="m-0 text-lg leading-[1.7] text-sj-ink-2">
            {p}
          </p>
        ))}
      </section>

      <Band tone="violet">
        <div className="mx-auto flex max-w-[900px] flex-col gap-6 text-center">
          <span className="text-sm font-semibold text-sj-lime">Our mission</span>
          <p className="m-0 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-[44px]">
            Give every early-career person in Pakistan a fair shot. Real jobs, clear details and an answer every time.{" "}
            <Em lime>Nobody left on read.</Em>
          </p>
          <span className="text-[15px] text-[#E4DDFF]">Shozab Jawwad and Salar Sabir · Co-founders, SwypeJobs · Karachi</span>
        </div>
      </Band>

      <Section className="pt-24">
        <H2>
          Three things we <Em>don’t compromise on.</Em>
        </H2>
        <Numbered
          items={[
            ["Student data first", "We never sell it. Students decide what employers see, and universities own their data."],
            ["Real jobs only", "Every employer is checked. No fake posts, no fees for applying."],
            ["No cold messages", "Chat opens only when both sides say yes. Nobody can message you first."],
          ]}
        />
      </Section>

      <Section>
        <H2>
          The people <Em>behind it.</Em>
        </H2>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))" }}>
          {FOUNDERS.map((f) => (
            <div key={f.name} className="flex flex-wrap items-start gap-6 rounded-[28px] border border-sj-line bg-white p-7">
              <Image src={f.photo} alt={f.name} width={120} height={120} className="h-[120px] w-[120px] rounded-full" />
              <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-2">
                <span className="font-display text-2xl font-bold tracking-[-0.02em]">{f.name}</span>
                <span className="text-sm font-semibold text-sj-violet-deep">{f.role}</span>
                <span className="text-[15px] leading-relaxed text-sj-muted">{f.bio}</span>
                <div className="mt-2 flex flex-wrap gap-4 text-sm font-semibold">
                  <a href={f.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sj-ink hover:text-sj-violet-deep">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                  <a href={`mailto:${f.email}`} className="text-sj-muted hover:text-sj-violet-deep">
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
          How we think <Em>about it.</Em>
        </H2>
        <Numbered
          items={[
            ["Built with career centers", "We design with the people who help students every day, not just for them."],
            ["Made for Pakistan", "Built around how hiring really works here: email, WhatsApp, campus fairs and all."],
            ["Show the work", "We share real numbers when we have them. No inflated claims."],
          ]}
        />
      </Band>

      <Section className="py-24">
        <div className="flex flex-col gap-3">
          <H2>
            Where we’re <Em>going.</Em>
          </H2>
          <p className="m-0 text-lg text-sj-muted">These are goals, not results. We’ll share real numbers as we reach them.</p>
        </div>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
          {[
            ["2027", "Launch", "5,000", "candidates on SwypeJobs in our launch year."],
            ["2028", "", "15,000", "candidates, with more career centers joining."],
            ["By 2030", "", "50,000", "candidates across Pakistan."],
          ].map(([year, tag, big, text]) => (
            <div key={year} className="flex flex-col gap-3 rounded-[28px] border border-sj-line bg-white p-8">
              <span className="flex items-center gap-2">
                <span className="text-sm font-semibold text-sj-muted">{year}</span>
                {tag ? <span className="rounded-full bg-sj-lime px-2.5 py-0.5 text-xs font-bold">{tag}</span> : null}
              </span>
              <span className="font-display text-[56px] font-bold leading-none tracking-[-0.05em] text-sj-violet">{big}</span>
              <span className="text-[15px] text-sj-muted">{text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Band tone="lime">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <h2 className="m-0 font-display text-[40px] font-bold leading-none tracking-[-0.045em] sm:text-[56px]">Be part of what’s next.</h2>
            <p className="m-0 text-[19px] text-[#27272A]">We read every email ourselves. Say hello.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillLink href={SITE.signup}>Sign up</PillLink>
            <PillLink href="mailto:shozab@swypejobs.app" variant="outline-dark">
              Email Shozab
            </PillLink>
            <PillLink href="mailto:salar@swypejobs.app" variant="outline-dark">
              Email Salar
            </PillLink>
          </div>
        </div>
      </Band>
    </MarketingShell>
  )
}
