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
            <PillLink href={SITE.signup}>
              Create your profile
            </PillLink>
            <div className="flex flex-wrap gap-2">
              {KINDS.map((k) => (
                <span key={k} className="rounded-md bg-mk-paper-2 px-3 py-1 text-[15px] font-medium text-mk-ink-2">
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
        <SectionHead title="Job hunting, done right." />
        <StatCards
          items={[
            { big: "1 card", title: "All the details", text: "Company, city and team up front." },
            { big: "1 swipe", title: "Apply fast", text: "Undo anytime." },
            { big: "0", title: "Ghosting", text: "Every application gets an answer." },
          ]}
        />
      </Section>

      <Split
        title="Know exactly where you stand."
        lede="Every application, live."
        items={["Live status updates", "Interview reminders", "Similar jobs if one closes"]}
        visual={
          <PreviewPanel tint="peach">
            <ApplicationsPreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        title="Learn from people who've done it."
        lede="Recruiters answer live every Thursday."
        items={["Groups by topic and city", "Real recruiters", "Safe and moderated"]}
        visual={
          <PreviewPanel tint="lav">
            <CommunityPreview />
          </PreviewPanel>
        }
      />
      <Split
        title="Fairs, workshops, CV reviews."
        lede="Book your spot in one tap."
        items={["Online and in person", "From us and your school", "Never pay to apply"]}
        visual={
          <PreviewPanel tint="mint">
            <EventsPreview />
          </PreviewPanel>
        }
      />

      <Section className="pb-[88px]">
        <SectionHead title="For every kind of start." />
        <ul className="m-0 grid list-none gap-x-10 gap-y-8 p-0" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
          {[
            ["Still studying", "Internships and part-time."],
            ["Fresh graduate", "Your first full-time job."],
            ["Diploma or self-taught", "Skills over degrees."],
            ["Switching careers", "A fresh start."],
          ].map(([t, d]) => (
            <li key={t} className="flex flex-col gap-2 border-t-2 border-mk-ink pt-5">
              <span className="text-xl font-bold">{t}</span>
              <span className="text-base text-mk-muted">{d}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Faq
        items={[
          { q: "Do I need to be at university?", a: "No. Anyone starting out can join." },
          { q: "Who sees my profile?", a: "Only employers you apply to." },
          { q: "Does it cost anything?", a: "Never." },
        ]}
      />
      <CtaBand title="Your first job is waiting." lede="Free, always." actions={[{ href: SITE.signup, label: "Create your profile" }]} />
    </MarketingShell>
  )
}

export const dynamic = "force-static"
