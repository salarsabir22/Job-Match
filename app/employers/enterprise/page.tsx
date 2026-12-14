import type { Metadata } from "next"
import { BarChart3, CalendarDays, FileClock, Handshake, KeyRound, LifeBuoy, Lock, ShieldCheck, UserCheck, UsersRound } from "lucide-react"
import { Band, CtaBand, Dot, HeroVisual, IconGrid, PageHero, PillLink, PreviewPanel, Section, SectionHead, Split } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { EventsPreview, PipelinePreview } from "@/components/site/previews"
import { EmployerSubnav } from "@/components/site/SiteHeader"
import { DEMO_EMAIL, SALES_EMAIL, SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For enterprise — SwypeJobs",
  description: "The early-career engine for Pakistan's leading employers. Graduate programmes, internships and campus hiring on one platform.",
  alternates: { canonical: "/employers/enterprise" },
}

export default function EnterprisePage() {
  return (
    <MarketingShell active="employers">
      <EmployerSubnav current={SITE.enterprise} />
      <PageHero
        eyebrow="For enterprise"
        title="The early-career engine for Pakistan's leading employers."
        lede="Graduate programmes, internships and campus hiring. One platform."
        actions={
          <>
            <PillLink href={SALES_EMAIL} size="lg">
              Talk to sales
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
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sj-ink text-[11px] font-bold text-white">SU</span>
                Approved by Seaview University
              </>
            }
            bottomChip={
              <>
                <Dot />
                Cohort ready
              </>
            }
          />
        }
      />

      <Section className="pt-[104px]">
        <SectionHead eyebrow="Enterprise" title="Enterprise control. Startup speed." />
        <IconGrid
          surface="line"
          min={300}
          items={[
            { icon: Handshake, title: "Campus partners", text: "Reach students through their schools." },
            { icon: CalendarDays, title: "Career fairs", text: "Virtual or on campus." },
            { icon: UsersRound, title: "Roles and permissions", text: "Right access for everyone." },
            { icon: KeyRound, title: "Single sign-on", text: "Use your company login." },
            { icon: BarChart3, title: "Reports", text: "See where hires come from." },
            { icon: LifeBuoy, title: "Dedicated support", text: "One named contact." },
          ]}
        />
      </Section>

      <Split
        eyebrow="Programmes"
        title="Run your graduate programme end to end."
        lede="Every school. One pipeline."
        items={["Move cohorts together", "Assessment stages", "Offer tracking"]}
        visual={
          <PreviewPanel tint="peach">
            <PipelinePreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        eyebrow="Reach"
        title="Be seen on campus."
        lede="Schools approve and share your jobs."
        items={["Approved badge", "Event sign-ups to pipeline", "Beyond the big cities"]}
        visual={
          <PreviewPanel tint="lav">
            <EventsPreview />
          </PreviewPanel>
        }
      />

      <Band tone="lav">
        <SectionHead eyebrow="Security" title="Ready for your IT review." />
        <IconGrid
          items={[
            { icon: Lock, title: "Encrypted", text: "At rest and in transit." },
            { icon: FileClock, title: "Access logs", text: "Every view recorded." },
            { icon: UserCheck, title: "Consent first", text: "Shared only when candidates apply." },
            { icon: ShieldCheck, title: "SSO and roles", text: "You control access." },
          ]}
        />
      </Band>

      <div id="contact" />
      <CtaBand
        title="Own your next hiring season."
        lede="Talk to our team today."
        actions={[
          { href: SALES_EMAIL, label: "Talk to sales" },
          { href: DEMO_EMAIL, label: "Book a demo" },
        ]}
      />
    </MarketingShell>
  )
}
