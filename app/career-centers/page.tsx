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
import { Band, CtaBand, Dot, Faq, FloatChip, H2, IconGrid, PageHero, PillLink, PreviewPanel, Section, SectionHead, Split, Steps, pillCls } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { CdcTodayPreview, ReportsPreview, ReviewPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "For career centers — SwypeJobs",
  description:
    "Get every student hired. One app for jobs, events, advising and reports, with your students' data as our top priority.",
  alternates: { canonical: "/career-centers" },
}

function PartnerButton({ onField }: { onField?: boolean }) {
  return (
    <BriefingRequest>
      <button type="button" className={pillCls(onField ? "marigold" : "dark")}>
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
      <PageHero
        eyebrow="For career centers"
        title="Get every student hired."
        lede="One app for jobs, events, advising and reports. Your students' data is our top priority."
        actions={
          <>
            <PartnerButton />
            <PillLink href="#privacy" variant="outline">
              Our privacy promise
            </PillLink>
          </>
        }
        visual={
          <div className="relative">
            <FloatChip className="-top-4 left-3 sm:-left-5">
              <Dot />
              Job approved
            </FloatChip>
            <PreviewPanel tint="glass" className="bg-mk-field px-4 py-10 sm:px-10 sm:py-14">
              <CdcTodayPreview />
            </PreviewPanel>
            <FloatChip className="-bottom-4 right-3 sm:-right-5" icon={<ShieldCheck className="h-5 w-5 text-mk-field" aria-hidden />}>
              Data owned by your school
            </FloatChip>
          </div>
        }
      />

      <Section className="flex-row flex-wrap items-start gap-14 py-20 sm:py-24">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          <H2>Most jobs still reach students by email.</H2>
          <p className="m-0 max-w-[60ch] text-lg leading-relaxed text-mk-muted">
            At most universities in Pakistan, a job comes in by email and gets forwarded to every student. CVs come back to another
            inbox. Events live in WhatsApp groups. Placements sit in a spreadsheet.
          </p>
          <p className="m-0 max-w-[60ch] text-lg leading-relaxed text-mk-muted">
            Students miss deadlines. Employers never hear back. And the career center can&apos;t see what worked.
          </p>
        </div>
        <ul className="m-0 flex min-w-0 flex-[1_1_420px] list-none flex-col p-0">
          {TODAY.map((t) => (
            <li key={t.tag} className="grid gap-x-5 gap-y-1 border-t-2 border-mk-line py-5 last:border-b-2 sm:grid-cols-[120px_1fr]">
              <span className="text-[15px] font-semibold text-mk-muted">{t.tag}</span>
              <span className="flex min-w-0 flex-col gap-1">
                <b className="font-semibold line-through decoration-mk-coral decoration-2">{t.title}</b>
                <span className="text-base text-mk-muted">{t.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead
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
        <SectionHead title="Student data is our top priority." />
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
        <SectionHead title="What employers see." />
        <div className="overflow-x-auto border-t-2 border-mk-ink">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="px-0 py-4 pr-6 text-[15px] font-semibold text-mk-muted">
                  Information
                </th>
                <th scope="col" className="px-0 py-4 pr-6 text-[15px] font-semibold text-mk-muted">
                  Employers see it
                </th>
              </tr>
            </thead>
            <tbody>
              {VISIBILITY.map(([info, seen]) => (
                <tr key={info} className="border-t border-mk-line">
                  <td className="py-4 pr-6 text-base font-semibold">{info}</td>
                  <td className={`py-4 text-base ${seen === "Never" ? "font-bold text-mk-field" : "text-mk-ink-2"}`}>{seen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Band tone="lav">
        <SectionHead title="Live in two weeks." />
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

      <div id="contact">
        <CtaBand title="Put your students to work." lede="Setup is free. Live in two weeks.">
          <PartnerButton onField />
        </CtaBand>
      </div>
    </MarketingShell>
  )
}
