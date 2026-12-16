"use client"

import { useState } from "react"
import { Checklist, PillLink, PreviewPanel } from "@/components/site/blocks"
import { CandidatesPreview, CdcTodayPreview, DiscoverPreview } from "@/components/site/previews"
import { SITE } from "@/components/site/site-links"

const TABS = [
  {
    tab: "Job seekers",
    eyebrow: "For job seekers",
    title: "Land your first job.",
    lede: "Real employers. Clear details. An answer every time.",
    items: ["Internships and first jobs", "Company, city and team on every card", "No connections needed"],
    cta: { href: SITE.signup, label: "Create your profile" },
    preview: <DiscoverPreview />,
  },
  {
    tab: "Employers",
    eyebrow: "For employers",
    title: "Hire the best of a new generation.",
    lede: "Full profiles. One swipe to shortlist. Hires in days.",
    items: ["Post free in five minutes", "Every applicant fully profiled", "One board for your team"],
    cta: { href: SITE.employers, label: "Post a job free" },
    preview: <CandidatesPreview />,
  },
  {
    tab: "Career centers",
    eyebrow: "For career centers",
    title: "Get every student hired.",
    lede: "Approve every job. Run every event. Prove every placement.",
    items: ["Only verified jobs", "Outcomes you can report", "Student data stays yours"],
    cta: { href: SITE.centers, label: "Partner with us" },
    preview: <CdcTodayPreview />,
  },
]

export function AudienceTabs() {
  const [tab, setTab] = useState(0)
  const t = TABS[tab]
  return (
    <>
      <div role="tablist" aria-label="Who it's for" className="flex gap-1 self-center rounded-full bg-white/16 p-[5px]">
        {TABS.map((item, i) => (
          <button
            key={item.tab}
            type="button"
            role="tab"
            id={`aud-tab-${i}`}
            aria-selected={tab === i}
            aria-controls="aud-panel"
            onClick={() => setTab(i)}
            className={`h-[46px] rounded-full px-4 font-semibold transition-colors sm:px-6 ${tab === i ? "bg-white text-sj-ink" : "text-white hover:bg-white/10"}`}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div id="aud-panel" role="tabpanel" aria-labelledby={`aud-tab-${tab}`} className="flex flex-wrap items-center gap-14">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-[18px]">
          <span className="text-sm font-semibold text-sj-lime">{t.eyebrow}</span>
          <h3 className="m-0 font-display text-[30px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[38px]">{t.title}</h3>
          <p className="m-0 text-lg text-[#E4DDFF]">{t.lede}</p>
          <Checklist items={t.items} tone="lime" />
          <div className="pt-1.5">
            <PillLink href={t.cta.href} variant="white">
              {t.cta.label}
            </PillLink>
          </div>
        </div>
        <div className="min-w-0 flex-[1.3_1_520px]">
          <PreviewPanel tint="glass">{t.preview}</PreviewPanel>
        </div>
      </div>
    </>
  )
}
