import type { Metadata } from "next"
import { BadgeCheck, Banknote, FileStack, Hand, MessageCircle, Ticket } from "lucide-react"
import { Band, CtaBand, Dot, Faq, HeroVisual, IconGrid, PageHero, PillLink, Plans, Section, SectionHead, Steps } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { PostJobPreview } from "@/components/site/previews"
import { EmployerSubnav } from "@/components/site/SiteHeader"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For individuals hiring — SwypeJobs",
  description: "Your next hire is one post away. Post for free and meet people who chose your job.",
  alternates: { canonical: "/employers/individuals" },
}

export default function IndividualsPage() {
  return (
    <MarketingShell active="employers">
      <EmployerSubnav current={SITE.individuals} />
      <PageHero
        eyebrow="For individuals"
        title="Your next hire is one post away."
        lede="Post for free. Meet people who chose your job."
        actions={
          <PillLink href={SITE.employerSignup} size="lg">
            Post a job free
          </PillLink>
        }
        visual={
          <HeroVisual
            preview={<PostJobPreview />}
            topChip={
              <>
                <span className="h-2.5 w-2.5 rounded-full bg-sj-green" />
                Your job is live
              </>
            }
            bottomChip={
              <>
                <Dot />3 new applicants
              </>
            }
          />
        }
      />

      <Section className="pt-[104px]">
        <SectionHead eyebrow="Made for you" title="Built for people who hire on their own." />
        <IconGrid
          surface="line"
          min={300}
          items={[
            { icon: Ticket, title: "Free to post", text: "No card needed." },
            { icon: FileStack, title: "Templates", text: "Pick a role, we fill it in." },
            { icon: Banknote, title: "Optional pay guide", text: "Add pay if you want. We show what is typical." },
            { icon: Hand, title: "Swipe to shortlist", text: "On laptop or phone." },
            { icon: MessageCircle, title: "Built-in chat", text: "Talk and book interviews." },
            { icon: BadgeCheck, title: "Verified badge", text: "Show you're real." },
          ]}
        />
      </Section>

      <Band tone="lav">
        <SectionHead eyebrow="How it works" title="Post. Shortlist. Hire." />
        <Steps
          items={[
            { title: "Post", text: "Role, city, team." },
            { title: "Swipe", text: "Shortlist the best." },
            { title: "Hire", text: "Chat and send an offer." },
          ]}
        />
      </Band>

      <Section className="py-[88px]">
        <SectionHead eyebrow="Plans" title="Start free." />
        <Plans
          plans={[
            {
              name: "Starter",
              price: "Free",
              note: "For one person hiring now",
              items: ["Up to 3 jobs at a time", "Unlimited applicants", "Swipe and chat"],
              cta: { href: SITE.employerSignup, label: "Post a job free" },
              featured: true,
            },
            {
              name: "Growing?",
              price: "Team plans",
              note: "For many roles",
              items: ["More jobs", "Invite your team", "Hiring board"],
              cta: { href: SITE.smb, label: "See team plans" },
            },
          ]}
        />
      </Section>

      <Faq
        items={[
          { q: "Do I need a company?", a: "Yes, a real business. We verify it once." },
          { q: "Short projects?", a: "Yes. Choose internship, part-time or project." },
        ]}
      />
      <CtaBand
        title="Make your next hire on SwypeJobs."
        lede="Free. Live in five minutes."
        actions={[{ href: SITE.employerSignup, label: "Post a job free" }]}
      />
    </MarketingShell>
  )
}
