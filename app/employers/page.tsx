import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Building, Building2, GraduationCap, Laptop, School, User } from "lucide-react"
import { Band, CtaBand, Dot, Faq, HeroVisual, IconGrid, PageHero, PillLink, PreviewPanel, Section, SectionHead, Split } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { CandidatesPreview, PipelinePreview, PostJobPreview } from "@/components/site/previews"
import { EmployerSubnav } from "@/components/site/SiteHeader"
import { SITE } from "@/components/site/site-links"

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
            <PillLink href={SITE.employerSignup} size="lg">
              Post a job free
            </PillLink>
            <PillLink href={SITE.enterprise} variant="outline" size="lg">
              Talk to sales
            </PillLink>
          </>
        }
        visual={
          <HeroVisual
            preview={<CandidatesPreview />}
            topChip={
              <>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sj-lav text-[11px] font-bold text-sj-violet-deep">HA</span>
                <span className="flex flex-col">
                  <span>New applicant</span>
                  <span className="text-xs font-normal text-sj-muted">Hamza Ali · Graduate, 2022</span>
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
        <SectionHead eyebrow="Solutions" title="Built for every team. From first hire to graduate programme." />
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
          {SOLUTIONS.map(({ href, icon: Icon, kicker, title, text }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-2.5 rounded-[24px] border border-sj-line bg-white p-[30px] text-sj-ink transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:text-sj-ink hover:shadow-[0_18px_40px_rgba(14,14,16,.08)]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-sj-lav-2">
                <Icon className="h-[26px] w-[26px] text-sj-violet" strokeWidth={1.8} />
              </span>
              <span className="mt-2 text-[13px] font-semibold text-sj-muted">{kicker}</span>
              <span className="font-display text-[24px] font-bold tracking-[-0.03em]">{title}</span>
              <span className="text-sm text-sj-muted">{text}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-sj-violet-deep">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Split
        eyebrow="Post"
        title="Live in five minutes."
        lede="Role, city and team. Add pay if you like."
        items={["Free to post", "Ready-made templates", "Optional pay range, with a guide"]}
        visual={
          <PreviewPanel tint="lime">
            <PostJobPreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        eyebrow="Review"
        title="Shortlist in seconds."
        lede="Every applicant arrives fully profiled."
        items={["Right to shortlist, left to pass", "Smart filters", "Polite replies sent for you"]}
        visual={
          <PreviewPanel tint="peach">
            <CandidatesPreview />
          </PreviewPanel>
        }
      />
      <Split
        eyebrow="Hire"
        title="Hire as one team."
        lede="Every candidate. Every stage. One board."
        items={["Drag and drop stages", "Team notes", "Book interviews in chat"]}
        visual={
          <PreviewPanel tint="sky">
            <PipelinePreview />
          </PreviewPanel>
        }
      />

      <Band tone="lav">
        <SectionHead eyebrow="Reach" title="Reach talent everywhere. Not just a few campuses." />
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
          { href: SITE.enterprise, label: "Talk to sales" },
        ]}
      />
    </MarketingShell>
  )
}
