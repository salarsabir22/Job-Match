import type { Metadata } from "next"
import {
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Download,
  Eye,
  FileClock,
  GraduationCap,
  Landmark,
  LogOut,
  Megaphone,
  ShieldCheck,
  Users,
} from "lucide-react"
import { BriefingRequest } from "@/components/waitlist/BriefingRequest"
import { Band, Dot, Faq, FloatChip, H2, IconGrid, PillLink, PreviewPanel, Section, SectionHead, Split, Steps } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { CdcTodayPreview, ReportsPreview, ReviewPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For career centers — SwypeJobs",
  description:
    "Get every student hired. One app for jobs, events, advising and reports, with your students' data as our top priority.",
  alternates: { canonical: "/career-centers" },
}

const pillCls = "inline-flex items-center justify-center rounded-full font-semibold transition-colors h-14 px-[30px] text-base"

function PartnerButton() {
  return (
    <BriefingRequest>
      <button type="button" className={`${pillCls} bg-sj-ink text-white hover:bg-[#27272A]`}>
        Partner with us
      </button>
    </BriefingRequest>
  )
}

const TODAY = [
  { tag: "Email", title: "FW: FW: Internship opportunity (urgent)", text: "Sent to 3,000 students. Most never open it." },
  { tag: "WhatsApp", title: "Batch 2026 Jobs group", text: "Lost under hundreds of messages." },
  { tag: "Spreadsheet", title: "placements_final_v3.xlsx", text: "Updated by hand every term." },
  { tag: "Google Form", title: "CV collection for career fair", text: "No idea who got hired after." },
]

const VISIBILITY: [string, string][] = [
  ["Profile and CV", "After they apply"],
  ["Phone number", "Only if they share it"],
  ["CGPA", "Only if they choose"],
  ["Student ID", "Never"],
  ["School reports", "Never"],
]

export default function CareerCentersPage() {
  return (
    <MarketingShell active="centers">
      <Band tone="hero" first innerClassName="flex-row flex-wrap items-center gap-14 pb-10 pt-14 sm:pt-[104px]">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <span className="text-sm font-semibold text-sj-violet-deep">For career centers</span>
          <h1 className="m-0 font-display text-[44px] font-bold leading-none tracking-[-0.045em] sm:text-[64px]">Get every student hired.</h1>
          <p className="m-0 max-w-[540px] text-xl leading-normal text-sj-ink-2">
            One app for jobs, events, advising and reports. Your students&apos; data is our top priority.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PartnerButton />
            <PillLink href="#privacy" variant="outline" size="lg">
              Our privacy promise
            </PillLink>
          </div>
        </div>
        <div className="relative min-w-0 flex-[1.2_1_480px] px-2 py-8">
          <FloatChip className="-top-1 left-0 sm:-left-4">
            <Dot />
            Job approved
          </FloatChip>
          <PreviewPanel tint="glass" className="bg-white/50 p-0 sm:p-0">
            <CdcTodayPreview />
          </PreviewPanel>
          <FloatChip className="-bottom-1 right-0 sm:-right-4" icon={<ShieldCheck className="h-5 w-5 text-sj-violet" />}>
            Data owned by your school
          </FloatChip>
        </div>
      </Band>

      <Section className="flex-row flex-wrap items-start gap-14 pt-[104px]">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          <span className="text-sm font-semibold text-sj-violet-deep">The problem today</span>
          <H2>Most jobs still reach students by email.</H2>
          <p className="m-0 text-lg leading-relaxed text-sj-muted">
            At most universities in Pakistan, a job comes in by email and gets forwarded to every student. CVs come back to another
            inbox. Events live in WhatsApp groups. Placements sit in a spreadsheet.
          </p>
          <p className="m-0 text-lg leading-relaxed text-sj-muted">
            Students miss deadlines. Employers never hear back. And the career center can&apos;t see what worked.
          </p>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
          {TODAY.map((t) => (
            <div key={t.tag} className="flex items-start gap-4 rounded-[18px] border border-sj-line bg-white p-5">
              <span className="w-[92px] shrink-0 rounded-full bg-sj-stone px-2.5 py-1 text-center text-xs font-semibold text-sj-ink-2">{t.tag}</span>
              <span className="flex min-w-0 flex-col gap-1">
                <b className="truncate font-semibold">{t.title}</b>
                <span className="text-sm text-sj-muted">{t.text}</span>
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="One app"
          title="Run your whole career center on one app."
          lede="Jobs, employers, events, advising and reports. No more email chains, WhatsApp groups and spreadsheets."
        />
        <IconGrid
          surface="line"
          min={300}
          items={[
            { icon: BadgeCheck, title: "Approve every job", text: "Only safe, verified jobs reach students." },
            { icon: Megaphone, title: "Share with students", text: "Your school badge on every job." },
            { icon: CalendarDays, title: "Events and advising", text: "Fairs, workshops, CV reviews." },
            { icon: BarChart3, title: "See outcomes", text: "Who applied, interviewed, got hired." },
            { icon: GraduationCap, title: "Alumni included", text: "Keep helping graduates." },
            { icon: Users, title: "Private community", text: "Your school's own group." },
          ]}
        />
      </Section>

      <Split
        eyebrow="Review"
        title="Approve jobs in seconds."
        lede="Risky listings flagged before they reach students."
        items={["Verified employers", "Unclear details flagged", "Reject with a reason"]}
        visual={
          <PreviewPanel tint="peach">
            <ReviewPreview />
          </PreviewPanel>
        }
      />
      <Split
        reverse
        eyebrow="Reports"
        title="Prove every placement."
        lede="Outcomes by programme, year and employer."
        items={["Small groups hidden", "Year on year", "Export in one click"]}
        visual={
          <PreviewPanel tint="sky">
            <ReportsPreview />
          </PreviewPanel>
        }
      />

      <Band tone="lav" id="privacy">
        <SectionHead eyebrow="Our privacy promise" title="Student data is our top priority." />
        <IconGrid
          min={300}
          items={[
            { icon: Landmark, title: "Your school owns the data", text: "We only use it to run SwypeJobs for you." },
            { icon: Eye, title: "Students decide", text: "Nothing reaches employers until they apply." },
            { icon: ShieldCheck, title: "Never sold", text: "Not to anyone. Not ever." },
            { icon: Download, title: "Consent first", text: "Students can download or delete any time." },
            { icon: FileClock, title: "Every view logged", text: "Staff see only what their role allows." },
            { icon: LogOut, title: "Leave any time", text: "Export it all. We delete the rest." },
          ]}
        />
        <div>
          <PillLink href={SITE.privacy} variant="outline">
            Read the privacy policy
          </PillLink>
        </div>
      </Band>

      <Section className="py-[88px]">
        <SectionHead eyebrow="Clear rules" title="What employers see." />
        <div className="overflow-hidden rounded-[22px] border border-sj-line bg-white">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-sj-stone">
                <th scope="col" className="px-6 py-4 text-sm font-semibold">
                  Information
                </th>
                <th scope="col" className="px-6 py-4 text-sm font-semibold">
                  Employers see it
                </th>
              </tr>
            </thead>
            <tbody>
              {VISIBILITY.map(([info, seen]) => (
                <tr key={info} className="border-t border-sj-line">
                  <td className="px-6 py-4 text-[15px] font-medium">{info}</td>
                  <td className={`px-6 py-4 text-[15px] ${seen === "Never" ? "font-semibold text-sj-green" : "text-sj-muted"}`}>{seen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Band tone="lav">
        <SectionHead eyebrow="Getting started" title="Live in two weeks." />
        <Steps
          items={[
            { title: "Talk to us", text: "Tell us what you need." },
            { title: "Set up", text: "Add your team and rules." },
            { title: "Invite students", text: "Share one link." },
          ]}
        />
      </Band>

      <Faq
        items={[
          { q: "Do students pay?", a: "Never." },
          { q: "Can students from other schools join?", a: "Yes. SwypeJobs is open to everyone starting out." },
          { q: "Who sees our students' data?", a: "Only your staff, by role." },
        ]}
      />

      <Band tone="lime" id="contact">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <h2 className="m-0 font-display text-[40px] font-bold leading-none tracking-[-0.045em] sm:text-[56px]">Put your students to work.</h2>
            <p className="m-0 text-[19px] text-[#27272A]">Setup is free. Live in two weeks.</p>
          </div>
          <PartnerButton />
        </div>
      </Band>
    </MarketingShell>
  )
}
