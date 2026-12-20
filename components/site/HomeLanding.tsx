import { BadgeCheck, FileText, Lock, MessageCircleReply } from "lucide-react"
import { AudienceTabs } from "@/components/site/AudienceTabs"
import { Band, IconGrid, PillLink } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { ApplicationsPreview, MessagesPreview, PipelinePreview, ReportsPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"
import { SwipeDemo } from "@/components/site/SwipeDemo"

const AVATARS: [string, string][] = [
  ["AS", "bg-[#E9E3FF] text-sj-violet-deep"],
  ["BA", "bg-sj-ink text-white"],
  ["MR", "bg-sj-stone text-sj-ink"],
  ["HQ", "bg-sj-violet text-white"],
]

const PLATFORM = [
  { title: "Apply in one swipe.", text: "Every status, in real time.", tint: "bg-[#EFEAFF]", preview: <ApplicationsPreview /> },
  { title: "Shortlisted? Start talking.", text: "Chat and interviews, one thread.", tint: "bg-[#F1FAD6]", preview: <MessagesPreview /> },
  { title: "Hire as a team.", text: "One board. Every candidate.", tint: "bg-[#FFEDE3]", preview: <PipelinePreview /> },
  { title: "Prove every placement.", text: "Reports deans and boards trust.", tint: "bg-[#E6EEFF]", preview: <ReportsPreview /> },
]

export function HomeLanding() {
  return (
    <MarketingShell active="home">
      {/* Hero */}
      <Band tone="hero" first innerClassName="flex-row flex-wrap items-center gap-12 pb-[88px] pt-14 sm:pt-[72px]">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[26px]">
          <h1 className="m-0 animate-in fade-in slide-in-from-bottom-3 font-display text-[40px] font-bold leading-none tracking-[-0.045em] duration-500 sm:text-[60px]">
            Your first job.
            <br />
            No connections needed.
          </h1>
          <p className="m-0 max-w-[540px] animate-in fade-in slide-in-from-bottom-3 text-[18px] leading-normal text-sj-ink-2 duration-700">
            Pakistan&apos;s career network for early talent. Real employers. One swipe to apply. Chat when they swipe back.
          </p>
          <div className="flex animate-in fade-in slide-in-from-bottom-3 flex-wrap items-center gap-3 duration-700">
            <PillLink href={SITE.signup} size="lg">
              Sign up
            </PillLink>
            <PillLink href={SITE.employers} variant="outline" size="lg">
              I&apos;m hiring
            </PillLink>
          </div>
          <div className="flex items-center gap-3.5 pt-1.5">
            <span aria-hidden className="flex">
              {AVATARS.map(([ini, cls], i) => (
                <span
                  key={ini}
                  className={`inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-white text-xs font-bold ${cls}`}
                  style={{ marginLeft: i ? -10 : 0 }}
                >
                  {ini}
                </span>
              ))}
            </span>
            <span className="text-sm text-sj-muted">Built for students, graduates and career starters.</span>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <SwipeDemo />
        </div>
      </Band>

      {/* Manifesto */}
      <section className="mx-auto flex max-w-[980px] flex-col items-center gap-[18px] px-6 pb-20 pt-[72px] text-center">
        <h2 className="m-0 font-display text-[32px] font-bold leading-[1.04] tracking-[-0.045em] sm:text-[48px]">
          Opportunity should depend on <span className="text-sj-violet">talent</span>, not connections.
        </h2>
        <p className="m-0 text-[16px] text-sj-muted">That&apos;s the career network we&apos;re building.</p>
      </section>

      {/* Who it's for */}
      <Band tone="violet" innerClassName="py-14 sm:py-20">
        <h2 className="m-0 text-center font-display text-[30px] font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-[44px]">
          One platform. Built for everyone in hiring.
        </h2>
        <AudienceTabs />
      </Band>

      {/* Platform */}
      <section className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-[72px] pt-[104px] sm:px-8">
        <div className="flex max-w-[760px] flex-col gap-3">
          <span className="text-sm font-semibold text-sj-violet-deep">The platform</span>
          <h2 className="m-0 font-display text-[30px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[42px]">
            Everything early hiring needs. Nothing it doesn&apos;t.
          </h2>
        </div>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))" }}>
          {PLATFORM.map((p) => (
            <div key={p.title} className="flex flex-col overflow-hidden rounded-[32px] border border-sj-line bg-white shadow-[0_1px_0_rgba(14,14,16,.04)]">
              <div className="flex flex-col gap-2 px-8 pt-8">
                <span className="font-display text-[26px] font-bold tracking-[-0.03em]">{p.title}</span>
                <span className="text-[14px] text-sj-muted">{p.text}</span>
              </div>
              <div aria-hidden className={`m-3 mt-7 flex justify-end overflow-hidden rounded-3xl pl-8 pt-8 ${p.tint}`}>
                <div className="pointer-events-none w-full max-w-[500px] origin-top-left">{p.preview}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Standard */}
      <Band tone="lav" innerClassName="py-14 sm:py-20">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <span className="text-sm font-semibold text-sj-violet-deep">Our standard</span>
          <h2 className="m-0 font-display text-[32px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[48px]">
            Real jobs. Real people. Real answers.
          </h2>
        </div>
        <IconGrid
          items={[
            { icon: BadgeCheck, title: "Verified employers", text: "Every company checked before it posts." },
            { icon: FileText, title: "Clear details", text: "Company, city and team on every job." },
            { icon: Lock, title: "Private by default", text: "You decide what employers see." },
            { icon: MessageCircleReply, title: "Answers, not silence", text: "Every application gets a reply." },
          ]}
        />
      </Band>

      {/* CTA */}
      <Band tone="lime">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <h2 className="m-0 font-display text-[34px] font-bold leading-none tracking-[-0.045em] sm:text-[48px]">
              Your career starts here.
            </h2>
            <p className="m-0 text-[16px] text-[#27272A]">Always free for job seekers.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PillLink href={SITE.signup}>Get started</PillLink>
            <PillLink href={SITE.employers} variant="outline-dark">
              I&apos;m hiring
            </PillLink>
          </div>
        </div>
      </Band>
    </MarketingShell>
  )
}
