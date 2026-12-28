import type { Metadata } from "next"
import { Fragment } from "react"
import { Check, Minus } from "lucide-react"
import { CtaBand, Faq, PageHero, Plans, Section, SectionHead } from "@/components/site/blocks"
import { MarketingShell } from "@/components/site/MarketingShell"
import { EMPLOYER_PLANS, PLAN_COMPARISON } from "@/components/site/plans"
import { SITE } from "@/components/site/site-links"

export const metadata: Metadata = {
  title: "Pricing — SwypeJobs",
  description: "Free for job seekers. Employers start free and pay only when the team grows.",
  alternates: { canonical: "/pricing" },
}

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-sj-violet" strokeWidth={2.4} role="img" aria-label="Included" />
  if (value === false) return <Minus className="mx-auto h-5 w-5 text-sj-line-2" role="img" aria-label="Not included" />
  return <span className="font-semibold">{value}</span>
}

function ComparePlans() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-sj-line bg-white">
      <table className="w-full table-fixed border-collapse text-[13px] sm:text-base">
        <thead>
          <tr className="border-b border-sj-line align-bottom">
            <th scope="col" className="w-[31%] px-3 py-5 text-left sm:w-[40%] sm:px-8">
              <span className="sr-only">Feature</span>
            </th>
            {EMPLOYER_PLANS.map((plan) => (
              <th key={plan.name} scope="col" className="px-1 py-5 text-center text-xs font-bold last:pr-2 sm:px-4 sm:text-base">
                {plan.name}
                <span className="mt-1 block text-[11px] font-normal text-sj-muted sm:text-sm">{plan.price === plan.name ? "Rs 0" : plan.price}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PLAN_COMPARISON.map((section) => (
            <Fragment key={section.group}>
              <tr className="bg-[#F4F0FF]">
                <th scope="colgroup" colSpan={4} className="px-3 py-2.5 text-left text-sm font-semibold text-sj-violet-deep sm:px-8">
                  {section.group}
                </th>
              </tr>
              {section.rows.map((row) => (
                <tr key={row.label} className="border-t border-sj-line">
                  <th scope="row" className="px-3 py-4 text-left font-medium sm:px-8">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={EMPLOYER_PLANS[i].name} className="px-1 py-4 text-center sm:px-4">
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function PricingPage() {
  return (
    <MarketingShell active="pricing">
      <PageHero
        eyebrow="Pricing"
        title="Start free. Pay when your team grows."
        lede="Job seekers never pay. These plans are for employers."
      />
      <Section>
        <Plans plans={EMPLOYER_PLANS} />
      </Section>
      <Section id="compare" className="pt-4">
        <SectionHead title="Compare plans" lede="Everything each plan includes." />
        <ComparePlans />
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
