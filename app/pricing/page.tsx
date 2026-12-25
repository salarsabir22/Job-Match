import type { Metadata } from "next"
import { CtaBand, Faq, PageHero, PillLink, Plans, Section } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { EMPLOYER_PLANS } from "@/components/site/plans"
import { DEMO_EMAIL, SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "Pricing — SwypeJobs",
  description: "Free for job seekers. Employers start free and pay only when the team grows.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <MarketingShell active="pricing">
      <PageHero
        eyebrow="Pricing"
        title="Start free. Pay when your team grows."
        lede="Job seekers never pay. These plans are for employers."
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
      />
      <Section>
        <Plans plans={EMPLOYER_PLANS} />
      </Section>
      <Faq
        items={[
          { q: "What counts as an open job?", a: "A job that is live now. Drafts, paused and closed jobs don't count." },
          { q: "What is a seat?", a: "One person on your company's team. The owner uses the first seat." },
          { q: "Can I switch plans later?", a: "Yes, any time. Your jobs, applicants and chats stay." },
          { q: "Do job seekers or universities pay?", a: "Job seekers never pay. Career centers can ask us for a demo." },
        ]}
      />
      <CtaBand title="Post your first job today." lede="Free, no card needed." actions={[{ href: SITE.employerSignup, label: "Start free" }]} />
    </MarketingShell>
  )
}

export const dynamic = "force-static"
