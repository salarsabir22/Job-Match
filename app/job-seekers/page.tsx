import type { Metadata } from "next"
import { CtaBand, Dot, Faq, HeroVisual, PageHero, PillLink, PreviewPanel, Section, SectionHead, Split, StatCards } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { ApplicationsPreview, CommunityPreview, DiscoverPreview, EventsPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For job seekers — SwypeJobs",
  description: "Get hired. No connections needed. Real employers, clear details and one swipe to apply.",
  alternates: { canonical: "/job-seekers" },
}

const KINDS = ["Internships", "Graduate jobs", "Full-time", "Part-time", "Remote"]

export default function JobSeekersPage() {
  return (
    <MarketingShell active="seekers">
      <PageHero
        eyebrow="For job seekers"
        title="Get hired. No connections needed."
        lede="Real employers. Clear details. One swipe to apply."
        actions={
          <>
            <PillLink href={SITE.signup} size="lg">
              Create your profile
            </PillLink>
            <div className="flex w-full flex-wrap gap-2">
              {KINDS.map((k) => (
                <span key={k} className="rounded-full border border-sj-line bg-white px-3.5 py-1.5 text-sm font-medium text-sj-ink-2">
                  {k}
                </span>
              ))}
            </div>
          </>
        }
        visual={
          <HeroVisual
            preview={<DiscoverPreview />}
            topChip={<span>Marketing Intern · Karachi</span>}
            bottomChip={
              <>
                <Dot />
                You were shortlisted
              </>
            }
          />
        }
      />

      <Section className="pt-[104px]">
        <SectionHead eyebrow="Why SwypeJobs" title="Job hunting, done right." />
        <StatCards
          items={[
            { big: "1 card", title: "All the details", text: "Company, city and team up front." },
            { big: "1 swipe", title: "Apply fast", text: "Undo anytime." },
            { big: "0", title: "Ghosting", text: "Every application gets an answer." },
          ]}
        />
      </Section>

      <Split
        eyebrow="Track"
        title="Know exactly where you stand."
        lede="Every application, live."
        items={["Live status updates", "Interview reminders", "Similar jobs if one closes"]}
        visual={
          <PreviewPanel tint="lime">
            <ApplicationsPreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        eyebrow="Community"
        title="Learn from people who've done it."
        lede="Recruiters answer live every Thursday."
        items={["Groups by topic and city", "Real recruiters", "Safe and moderated"]}
        visual={
          <PreviewPanel tint="peach">
            <CommunityPreview />
          </PreviewPanel>
        }
      />
      <Split
        eyebrow="Events"
        title="Fairs, workshops, CV reviews."
        lede="Book your spot in one tap."
        items={["Online and in person", "From us and your school", "Never pay to apply"]}
        visual={
          <PreviewPanel tint="sky">
            <EventsPreview />
          </PreviewPanel>
        }
      />

      <Section className="pb-[88px]">
        <SectionHead title="For every kind of start." />
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
          {[
            ["Still studying", "Internships and part-time."],
            ["Fresh graduate", "Your first full-time job."],
            ["Diploma or self-taught", "Skills over degrees."],
            ["Switching careers", "A fresh start."],
          ].map(([t, d]) => (
            <div key={t} className="flex flex-col gap-2 rounded-[20px] border border-sj-line bg-white p-[22px]">
              <span className="text-xl font-bold">{t}</span>
              <span className="text-sm text-sj-muted">{d}</span>
            </div>
          ))}
        </div>
      </Section>

      <Faq
        items={[
          { q: "Do I need to be at university?", a: "No. Anyone starting out can join, with or without a university." },
          { q: "Who sees my profile?", a: "Employers you apply to, and your career center if your university has one. You can also let anyone with the link see a public version. Change this any time in Settings." },
          { q: "Does it cost anything?", a: "No. It is always free for job seekers." },
        ]}
      />
      <CtaBand title="Your first job is waiting." lede="Free, always." actions={[{ href: SITE.signup, label: "Create your profile" }]} />
    </MarketingShell>
  )
}

export const dynamic = "force-static"
