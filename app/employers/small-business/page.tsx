import type { Metadata } from "next"
import { Briefcase, CalendarClock, Columns3, GraduationCap, Store, Users } from "lucide-react"
import { Band, CtaBand, Dot, Faq, HeroVisual, IconGrid, PageHero, PillLink, Plans, PreviewPanel, Section, SectionHead, Split } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { PipelinePreview } from "@/components/site/previews"
import { EmployerSubnav } from "@/components/site/SiteHeader"
import { DEMO_EMAIL, SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For small and mid-size businesses — SwypeJobs",
  description: "Hire like a big company, without the big HR team. Every role, every teammate, one board.",
  alternates: { canonical: "/employers/small-business" },
}

export default function SmallBusinessPage() {
  return (
    <MarketingShell active="employers">
      <EmployerSubnav current={SITE.smb} />
      <PageHero
        eyebrow="For small and mid-size businesses"
        title="Hire like a big company. Without the big HR team."
        lede="Every role, every teammate, one board."
        actions={
          <>
            <PillLink href={SITE.employerSignup} size="lg">
              Start free
            </PillLink>
            <PillLink href={DEMO_EMAIL} variant="outline" size="lg">
              Book a demo
            </PillLink>
          </>
        }
        visual={
          <HeroVisual
            preview={<PipelinePreview />}
            topChip={
              <>
                <span className="flex">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sj-lav text-[11px] font-bold text-sj-violet-deep">SM</span>
                  <span className="-ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sj-ink text-[11px] font-bold text-white">UT</span>
                </span>
                2 teammates reviewing
              </>
            }
            bottomChip={
              <>
                <Dot />
                Offer accepted
              </>
            }
          />
        }
      />

      <Section className="pt-[104px]">
        <SectionHead eyebrow="Built for growing teams" title="One system for every hire." />
        <IconGrid
          surface="line"
          min={300}
          items={[
            { icon: Briefcase, title: "Many jobs", text: "All roles side by side." },
            { icon: Users, title: "Your team", text: "Review, rate and comment." },
            { icon: Columns3, title: "Hiring board", text: "Applied to hired, at a glance." },
            { icon: Store, title: "Company page", text: "Show your culture." },
            { icon: GraduationCap, title: "Campus reach", text: "Shared by partner schools." },
            { icon: CalendarClock, title: "Easy interviews", text: "Candidates pick a slot." },
          ]}
        />
      </Section>

      <Split
        reverse
        eyebrow="Decide together"
        title="One board. No spreadsheets."
        lede="Everyone sees the same thing."
        items={["Ratings and notes", "Mention a teammate", "Full history"]}
        visual={
          <PreviewPanel tint="peach">
            <PipelinePreview />
          </PreviewPanel>
        }
      />

      <Band tone="lav">
        <SectionHead eyebrow="Plans" title="Simple plans." />
        <Plans
          plans={[
            {
              name: "Starter",
              price: "Free",
              note: "To try it",
              items: ["3 jobs", "1 seat", "Swipe and chat"],
              cta: { href: SITE.employerSignup, label: "Start free" },
            },
            {
              name: "Team",
              price: "Rs 5,499 / mo",
              note: "For growing teams",
              items: ["25 jobs", "10 seats", "Board, notes, campus reach"],
              cta: { href: SITE.employerSignup, label: "Start free trial" },
              featured: true,
            },
            {
              name: "Enterprise",
              price: "Custom",
              note: "500+ people",
              items: ["Unlimited", "SSO and reports", "Dedicated support"],
              cta: { href: SITE.enterprise, label: "Talk to sales" },
            },
          ]}
        />
      </Band>

      <Faq
        items={[
          { q: "Switch plans later?", a: "Any time. Nothing is lost." },
          { q: "Any contract?", a: "No. Month to month." },
        ]}
      />
      <CtaBand
        title="Build your team with SwypeJobs."
        lede="Start free today."
        actions={[
          { href: SITE.employerSignup, label: "Start free" },
          { href: DEMO_EMAIL, label: "Book a demo" },
        ]}
      />
    </MarketingShell>
  )
}
