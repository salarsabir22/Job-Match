import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Building, Building2, GraduationCap, Laptop, School, User } from "lucide-react"
import { Band, CtaBand, Dot, Faq, HeroVisual, IconGrid, PageHero, PillLink, PreviewPanel, Section, SectionHead, Split } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { CandidatesPreview, PipelinePreview, PostJobPreview } from "@/components/site/previews"
import { EmployerSubnav } from "@/components/site/SiteHeader"
import { SALES_EMAIL, SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For employers — SwypeJobs",
  description: "Hire the best of a new generation. Pakistan's top early talent, fully profiled and one swipe away.",
  alternates: { canonical: "/employers" },
}

const SOLUTIONS = [
  { href: SITE.individuals, icon: User, kicker: "Recruiters and founders", title: "Individuals", text: "Hiring one or two people." },
  { href: SITE.smb, icon: Building, kicker: "Teams of 10 to 500", title: "Small and mid-size", text: "Many roles, one simple board." },
  { href: SITE.enterprise, icon: Building2, kicker: "500+ people", title: "Enterprise", text: "Graduate and campus hiring at scale." },
]

export default function EmployersPage() {
  return (
    <MarketingShell active="employers">
      <EmployerSubnav current={SITE.employers} />
      <PageHero
        eyebrow="For employers"
        title="Hire the best of a new generation."
        lede="Pakistan's top early talent, fully profiled and one swipe away."
        actions={
          <>
            <PillLink href={SITE.employerSignup}>
              Post a job free
            </PillLink>
            <PillLink href={SALES_EMAIL} variant="outline">
              Talk to sales
            </PillLink>
          </>
        }
        visual={
          <HeroVisual
            preview={<CandidatesPreview />}
            topChip={
              <>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-mk-paper-2 text-[11px] font-bold text-mk-brand">HA</span>
                <span className="flex flex-col">
                  <span>New applicant</span>
                  <span className="text-xs font-normal text-mk-muted">Hamza Ali · Graduate, 2022</span>
                </span>
              </>
            }
            bottomChip={
              <>
                <Dot />4 shortlisted this week
              </>
            }
          />
        }
      />

      <Section className="pt-[104px]">
        <SectionHead title="Built for every team. From first hire to graduate programme." />
        <ul className="m-0 flex list-none flex-col p-0">
          {SOLUTIONS.map(({ href, icon: Icon, kicker, title, text }) => (
            <li key={href} className="border-t-2 border-mk-ink last:border-b-2">
              <Link
                href={href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-2 py-7 text-mk-ink hover:text-mk-ink md:grid-cols-[56px_1fr_220px_auto]"
              >
                <Icon className="h-8 w-8 text-mk-brand" strokeWidth={1.8} aria-hidden />
                <span className="col-span-2 flex flex-col gap-1 md:col-span-1">
                  <span className="mk-wide text-[26px] font-extrabold leading-tight group-hover:underline group-hover:decoration-mk-accent group-hover:decoration-[3px] group-hover:underline-offset-4">
                    {title}
                  </span>
                  <span className="text-lg text-mk-muted">{text}</span>
                </span>
                <span className="col-span-2 text-base font-semibold text-mk-ink-2 md:col-span-1">{kicker}</span>
                <ArrowRight className="col-start-2 row-start-1 h-6 w-6 transition-transform group-hover:translate-x-1 md:col-start-auto md:row-start-auto" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Split
        title="Live in five minutes."
        lede="Role, city and team. Add pay if you like."
        items={["Free to post", "Ready-made templates", "Optional pay range, with a guide"]}
        visual={
          <PreviewPanel tint="peach">
            <PostJobPreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        title="Shortlist in seconds."
        lede="Every applicant arrives fully profiled."
        items={["Right to shortlist, left to pass", "Smart filters", "Polite replies sent for you"]}
        visual={
          <PreviewPanel tint="lav">
            <CandidatesPreview />
          </PreviewPanel>
        }
      />
      <Split
        title="Hire as one team."
        lede="Every candidate. Every stage. One board."
        items={["Drag and drop stages", "Team notes", "Book interviews in chat"]}
        visual={
          <PreviewPanel tint="mint">
            <PipelinePreview />
          </PreviewPanel>
        }
      />

      <Band tone="lav">
        <SectionHead title="Reach talent everywhere. Not just a few campuses." />
        <IconGrid
          items={[
            { icon: GraduationCap, title: "Universities", text: "Students and graduates." },
            { icon: School, title: "Colleges and diplomas", text: "Practical skills, ready to work." },
            { icon: Laptop, title: "Self-taught", text: "Real projects to show." },
            { icon: BadgeCheck, title: "Career center approved", text: "Shared by partner schools." },
          ]}
        />
      </Band>

      <Faq
        items={[
          { q: "How much does it cost?", a: "Posting is free. Team and enterprise plans add more." },
          { q: "Do I have to show the pay?", a: "No. It's your choice. If you add a pay range, it shows on the card." },
          { q: "Who can apply?", a: "Students, graduates and career starters." },
        ]}
      />
      <CtaBand
        title="Your next great hire is starting out."
        lede="Post free. Hire this month."
        actions={[
          { href: SITE.employerSignup, label: "Post a job free" },
          { href: SALES_EMAIL, label: "Talk to sales" },
        ]}
      />
    </MarketingShell>
  )
}
