import { Bell, Calendar, Check, MapPin, MessageSquare, Search, X } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { cn } from "@/lib/utils"

/**
 * Static, decorative previews of the product used on marketing pages.
 * They mirror the real app screens (Dec 2026 redesign) without loading data.
 */

const NAV: Record<string, string[]> = {
  student: ["Discover", "Applications", "Messages", "Community", "Career center", "Me"],
  employer: ["Candidates", "Jobs", "Messages", "Company"],
  cdc: ["Today", "Review", "People", "Campus", "Reports"],
}

function Window({
  role,
  active,
  children,
  className,
}: {
  role: keyof typeof NAV
  active: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-full max-w-[600px] overflow-hidden rounded-[14px] border border-sj-line bg-[#F8F8F6] text-left text-sj-ink shadow-[0_30px_60px_rgba(20,8,80,.18)]",
        className
      )}
    >
      <div className="hidden w-[132px] shrink-0 flex-col gap-3 border-r border-sj-line bg-white p-3 sm:flex">
        <div className="flex items-center justify-between">
          <Logo size={13} />
          <Bell className="h-3 w-3 text-sj-muted" />
        </div>
        {role === "employer" ? (
          <span className="rounded-full bg-sj-ink py-1.5 text-center text-[9px] font-semibold text-white">+ Post a job</span>
        ) : null}
        <div className="flex flex-col gap-0.5">
          {NAV[role].map((n) => (
            <span
              key={n}
              className={cn("rounded-md px-2 py-1.5 text-[10px]", n === active ? "bg-sj-stone font-semibold" : "text-sj-ink-2")}
            >
              {n}
            </span>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">{children}</div>
    </div>
  )
}

function Title({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-display text-[14px] font-bold tracking-[-0.02em]">{children}</span>
      {sub ? <span className="text-[10px] text-sj-muted">{sub}</span> : null}
    </div>
  )
}

const STATUS: Record<string, string> = {
  Applied: "bg-sj-stone text-sj-ink-2",
  Shortlisted: "bg-sj-lav text-sj-violet-deep",
  Interview: "bg-sj-amber-bg text-sj-amber",
  Offer: "bg-sj-green-bg text-sj-green",
  Pending: "bg-sj-amber-bg text-sj-amber",
  Approved: "bg-sj-green-bg text-sj-green",
}

function Pill({ s }: { s: string }) {
  return <span className={cn("rounded-full px-2 py-0.5 text-[9px] font-semibold", STATUS[s] ?? STATUS.Applied)}>{s}</span>
}

export function DiscoverPreview() {
  return (
    <Window role="student" active="Discover">
      <Title sub="12 new jobs for you today">Discover</Title>
      <div className="flex gap-3">
        <div className="relative flex min-w-0 flex-1 flex-col gap-2 rounded-2xl border border-sj-line bg-white p-4 shadow-[0_18px_34px_-18px_rgba(14,14,16,.35)]">
          <span className="text-[10px] text-sj-muted">Internship · Karachi</span>
          <span className="font-display text-base font-semibold tracking-[-0.02em]">Marketing intern</span>
          <span className="text-[10px] leading-snug text-sj-muted">
            Arzoo Retail
            <br />
            Hybrid · 3 months
          </span>
          <span className="flex gap-1">
            <span className="rounded-full bg-sj-lav px-2 py-0.5 text-[9px] font-semibold text-sj-violet-deep">Canva</span>
            <span className="rounded-full bg-sj-lav px-2 py-0.5 text-[9px] font-semibold text-sj-violet-deep">Social media</span>
          </span>
          <span className="mt-2 text-[11px] font-semibold">PKR 60–90k / month</span>
          <div className="mt-1 flex justify-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#E5583A] shadow">
              <X className="h-4 w-4" strokeWidth={3} />
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#12A06E] shadow">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
          </div>
        </div>
        <div className="hidden w-[38%] flex-col gap-2 md:flex">
          {["Data analyst · Sahil Apps", "Design intern · Pixelhaus", "Trainee · Kinara"].map((j) => (
            <span key={j} className="rounded-xl border border-sj-line bg-white px-2.5 py-2 text-[10px] font-medium">
              {j}
            </span>
          ))}
        </div>
      </div>
    </Window>
  )
}

export function ApplicationsPreview() {
  const rows: [string, string, string][] = [
    ["Engineering intern", "Indus Systems", "Interview"],
    ["Data analyst", "Sahil Apps", "Shortlisted"],
    ["Marketing intern", "Arzoo Retail", "Applied"],
    ["Management trainee", "Kinara Consumer", "Offer"],
  ]
  return (
    <Window role="student" active="Applications">
      <Title sub="9 active · 2 need you">Applications</Title>
      <div className="flex flex-col overflow-hidden rounded-xl border border-sj-line bg-white">
        {rows.map(([t, c, s]) => (
          <div key={t} className="flex items-center gap-2 border-b border-sj-line px-3 py-2.5 last:border-0">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-sj-stone text-[9px] font-bold">
              {c.slice(0, 2).toUpperCase()}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[11px] font-semibold">{t}</span>
              <span className="text-[9px] text-sj-muted">{c}</span>
            </span>
            <Pill s={s} />
          </div>
        ))}
      </div>
    </Window>
  )
}

export function MessagesPreview() {
  return (
    <Window role="student" active="Messages">
      <Title sub="Indus Systems · Engineering intern">Nadia Rehman</Title>
      <div className="flex flex-col gap-2">
        <span className="max-w-[78%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[11px] shadow-sm">
          Hi Ayesha! We loved your profile. Are you free for a 20 minute call this week?
        </span>
        <span className="max-w-[78%] self-end rounded-2xl rounded-br-md bg-sj-ink px-3 py-2 text-[11px] text-white">
          Yes, that would be great. Thank you!
        </span>
        <div className="flex flex-col gap-1.5 rounded-xl border border-sj-lav-line bg-sj-lav-2 p-2.5">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold">
            <Calendar className="h-3 w-3" /> Pick an interview slot
          </span>
          <div className="flex gap-1.5">
            {["Tue 11:00", "Wed 15:30", "Thu 10:00"].map((t, i) => (
              <span
                key={t}
                className={cn("rounded-full px-2 py-1 text-[9px] font-semibold", i === 1 ? "bg-sj-violet text-white" : "bg-white")}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Window>
  )
}

export function CommunityPreview() {
  return (
    <Window role="student" active="Community">
      <Title sub="Rooms by topic and city">Community</Title>
      <div className="flex flex-col gap-2">
        {[
          ["Ask a recruiter", "Live every Thursday · 6 pm", "214 members"],
          ["First jobs in Karachi", "Ali: Anyone heard back from Kinara?", "1.2k members"],
          ["CV clinic", "Sara: Posted my CV for feedback", "860 members"],
        ].map(([t, s, m]) => (
          <div key={t} className="flex items-center gap-2.5 rounded-xl border border-sj-line bg-white px-3 py-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sj-lav">
              <MessageSquare className="h-3.5 w-3.5 text-sj-violet" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[11px] font-semibold">{t}</span>
              <span className="truncate text-[9px] text-sj-muted">{s}</span>
            </span>
            <span className="text-[9px] text-sj-muted">{m}</span>
          </div>
        ))}
      </div>
    </Window>
  )
}

export function EventsPreview() {
  return (
    <Window role="student" active="Career center">
      <Title sub="Seaview + SwypeJobs">Events</Title>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["12", "JAN", "Winter career fair", "On campus · 40 employers"],
          ["18", "JAN", "CV review clinic", "Online · 30 min slots"],
          ["24", "JAN", "Ask a recruiter", "Online · live Q&A"],
          ["02", "FEB", "Tech meetup", "Karachi · in person"],
        ].map(([d, m, t, s]) => (
          <div key={t} className="flex gap-2 rounded-xl border border-sj-line bg-white p-2.5">
            <span className="flex w-8 shrink-0 flex-col items-center rounded-lg bg-sj-lav py-1">
              <span className="text-sm font-bold leading-none">{d}</span>
              <span className="text-[8px] font-semibold text-sj-violet-deep">{m}</span>
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[11px] font-semibold">{t}</span>
              <span className="truncate text-[9px] text-sj-muted">{s}</span>
            </span>
          </div>
        ))}
      </div>
    </Window>
  )
}

export function CandidatesPreview() {
  return (
    <Window role="employer" active="Candidates">
      <Title sub="Brand intern · 8 new applicants">Candidates</Title>
      <div className="flex flex-col gap-2.5 rounded-2xl border border-sj-line bg-white p-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sj-lav text-[11px] font-bold text-sj-violet-deep">
            AK
          </span>
          <span className="flex flex-col">
            <span className="text-[13px] font-semibold">Ayesha Khan</span>
            <span className="text-[10px] text-sj-muted">BBA, Seaview University · 2027</span>
          </span>
        </div>
        <span className="flex flex-wrap gap-1">
          {["Brand strategy", "Canva", "Copywriting", "Excel"].map((s) => (
            <span key={s} className="rounded-full bg-sj-stone px-2 py-0.5 text-[9px] font-semibold">
              {s}
            </span>
          ))}
        </span>
        <span className="text-[10px] leading-snug text-sj-muted">
          Ran social media for the university business society. Grew Instagram from 2k to 9k in a year.
        </span>
        <div className="flex gap-2">
          <span className="flex-1 rounded-full border border-sj-line-2 py-1.5 text-center text-[10px] font-semibold">Pass</span>
          <span className="flex-1 rounded-full bg-sj-ink py-1.5 text-center text-[10px] font-semibold text-white">Shortlist</span>
        </div>
      </div>
    </Window>
  )
}

export function PostJobPreview() {
  return (
    <Window role="employer" active="Jobs">
      <Title sub="Step 1 of 3 · The role">Post a job</Title>
      <div className="flex flex-col gap-2 rounded-2xl border border-sj-line bg-white p-4">
        {[
          ["Job title", "Brand intern"],
          ["City", "Karachi · Hybrid"],
          ["Team", "Brand marketing"],
          ["Pay (optional)", "PKR 50–70k / month"],
        ].map(([l, v]) => (
          <label key={l} className="flex flex-col gap-1">
            <span className="text-[9px] font-semibold text-sj-muted">{l}</span>
            <span className="rounded-lg border border-sj-line-2 px-2.5 py-1.5 text-[11px]">{v}</span>
          </label>
        ))}
        <span className="mt-1 self-end rounded-full bg-sj-ink px-3 py-1.5 text-[10px] font-semibold text-white">Continue</span>
      </div>
    </Window>
  )
}

export function PipelinePreview() {
  const cols: [string, string[]][] = [
    ["Shortlisted", ["Ayesha K.", "Bilal A."]],
    ["Interview", ["Maham R.", "Hamza Q."]],
    ["Offer", ["Sana T."]],
    ["Hired", ["Usman F."]],
  ]
  return (
    <Window role="employer" active="Jobs">
      <Title sub="Brand intern · 6 in progress">Pipeline</Title>
      <div className="grid grid-cols-4 gap-1.5">
        {cols.map(([c, people]) => (
          <div key={c} className="flex flex-col gap-1.5 rounded-xl bg-sj-stone p-1.5">
            <span className="px-1 text-[9px] font-semibold text-sj-muted">
              {c} · {people.length}
            </span>
            {people.map((p) => (
              <span key={p} className="rounded-lg border border-sj-line bg-white px-1.5 py-2 text-[10px] font-semibold">
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Window>
  )
}

export function CdcTodayPreview() {
  return (
    <Window role="cdc" active="Today">
      <Title sub="Seaview University · Career Development Center">Good morning, Sara</Title>
      <div className="grid grid-cols-3 gap-2">
        {[
          ["5", "jobs to review"],
          ["38", "students hired"],
          ["12", "events this month"],
        ].map(([n, l]) => (
          <div key={l} className="flex flex-col rounded-xl border border-sj-line bg-white p-2.5">
            <span className="font-display text-xl font-bold">{n}</span>
            <span className="text-[9px] text-sj-muted">{l}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col overflow-hidden rounded-xl border border-sj-line bg-white">
        <span className="border-b border-sj-line px-3 py-2 text-[10px] font-semibold">Needs you today</span>
        {["Brand intern · Kinara Consumer", "Data analyst · Sahil Apps", "Partner request · Indus Systems"].map((r) => (
          <span key={r} className="flex items-center justify-between border-b border-sj-line px-3 py-2 text-[10px] last:border-0">
            {r}
            <Pill s="Pending" />
          </span>
        ))}
      </div>
    </Window>
  )
}

export function ReviewPreview() {
  return (
    <Window role="cdc" active="Review">
      <Title sub="5 jobs waiting · oldest 2 days">Review</Title>
      {[
        ["Brand intern", "Kinara Consumer · Verified", false],
        ["Sales associate", "New company · pay not listed", true],
      ].map(([t, s, flag]) => (
        <div key={t as string} className="flex flex-col gap-2 rounded-xl border border-sj-line bg-white p-3">
          <span className="flex items-center justify-between">
            <span className="text-[12px] font-semibold">{t}</span>
            {flag ? (
              <span className="rounded-full bg-sj-amber-bg px-2 py-0.5 text-[9px] font-semibold text-sj-amber">Check details</span>
            ) : (
              <span className="rounded-full bg-sj-green-bg px-2 py-0.5 text-[9px] font-semibold text-sj-green">Looks good</span>
            )}
          </span>
          <span className="text-[10px] text-sj-muted">{s}</span>
          <span className="flex gap-1.5">
            <span className="rounded-full bg-sj-ink px-3 py-1 text-[9px] font-semibold text-white">Approve</span>
            <span className="rounded-full border border-sj-line-2 px-3 py-1 text-[9px] font-semibold">Reject with reason</span>
          </span>
        </div>
      ))}
    </Window>
  )
}

export function ReportsPreview() {
  const bars = [42, 58, 51, 67, 74, 81]
  return (
    <Window role="cdc" active="Reports">
      <Title sub="Class of 2026 · placed within 6 months">Reports</Title>
      <div className="flex flex-col gap-2 rounded-xl border border-sj-line bg-white p-3">
        <span className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold">81%</span>
          <span className="text-[10px] font-semibold text-sj-green">+14 pts on last year</span>
        </span>
        <div className="flex h-24 items-end gap-2">
          {bars.map((b, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-sj-violet" : "bg-sj-lav-line")}
              style={{ height: `${b}%` }}
            />
          ))}
        </div>
        <span className="flex justify-between text-[9px] text-sj-muted">
          {["BBA", "CS", "Media", "Econ", "Eng", "All"].map((p) => (
            <span key={p}>{p}</span>
          ))}
        </span>
      </div>
    </Window>
  )
}

export function SearchChip() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-sj-line bg-white px-3 py-1.5 text-xs text-sj-muted">
      <Search className="h-3 w-3" /> Search jobs <MapPin className="h-3 w-3" /> Karachi
    </span>
  )
}
