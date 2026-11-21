import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service — swypejobs",
  description:
    "The rules for using SwypeJobs as a job seeker, alumnus, employer or university.",
}

type Section = {
  id: string
  heading: string
  paragraphs: string[]
}

const sections: Section[] = [
  {
    id: "about",
    heading: "1. About these Terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of swypejobs.app, SwypeJobs websites, applications, university-branded portals and related features (the \u201cServices\u201d). The Services are operated by SwypeJobs (\u201cSwypeJobs\u201d, \u201cwe\u201d, \u201cus\u201d). By creating an account or using the Services, you agree to these Terms and our Privacy Policy. If you use the Services for an organization, you confirm that you are authorized to bind it.",
      "A signed university agreement, employer order form or data processing addendum may add to or override these Terms for that organization and service. Mandatory law prevails over any conflicting term.",
    ],
  },
  {
    id: "eligibility",
    heading: "2. Who may use SwypeJobs and account security",
    paragraphs: [
      "SwypeJobs provides separate experiences for students and job seekers, alumni, employers and recruiters, and university or Career Development Center (CDC) staff. The Services are intended for users aged 18 or older. Under-18 access is permitted only through an expressly approved university-supervised arrangement with required guardian authorization and legal safeguards.",
      "You must provide accurate information, keep your login credentials secure, use only accounts assigned to you and promptly report suspected unauthorized access. Campus single sign-on (SSO) may be used for approved university accounts. Employers and recruiters may be required to verify their identity, company and authority by email, OTP or other checks. You are responsible for activity under your account.",
    ],
  },
  {
    id: "user-groups",
    heading: "3. Rules for each user group",
    paragraphs: [
      "Students and job seekers may create and maintain profiles, upload CVs and credentials, discover jobs, swipe, apply, save jobs, message where enabled, join events and use career resources. Keep information accurate and share only documents you are entitled to provide.",
      "Alumni may use job-seeker features, maintain employment history, access alumni opportunities and opt into mentorship. Do not misrepresent qualifications, employment or mentoring experience.",
      "Employers and recruiters may create company profiles, publish legitimate jobs and internships, define lawful target criteria, review applicants, download documents provided for recruitment, manage hiring stages, message eligible candidates and connect approved ATS tools. They must have authority to represent the company and must comply with employment, privacy, anti-discrimination and advertising laws.",
      "Universities and CDC staff may manage their own tenant, invite and verify stakeholders, curate and approve jobs, communicate with their community, manage advising, events, surveys, international opportunities and placement reporting. They must use institutional data only for authorized university purposes and assign access only to staff who need it.",
    ],
  },
  {
    id: "portals",
    heading: "4. University portals, invitations and partnerships",
    paragraphs: [
      "A university may invite students, alumni, faculty, staff and employers to its branded SwypeJobs portal and may connect its campus portal through SSO. A university-imported account remains unclaimed and hidden until the user activates it. The university and SwypeJobs may use the account and institutional data as described in the Privacy Policy and the university agreement.",
      "An employer may request a partnership with a university. A CDC may also invite an employer by submitting its business contact details through the Services. SwypeJobs may send an invitation email stating that the named university or career office has invited the employer to join. The employer must complete registration and verification; the relationship is not approved until the CDC accepts it or the configured approval process is completed.",
    ],
  },
  {
    id: "jobs",
    heading: "5. Jobs, audiences and CDC curation",
    paragraphs: [
      "Employers choose the permitted audience when posting a job: the wider SwypeJobs audience or selected universities with which they have a partnership. A university-only job may be sent to that CDC for approval before publication. The CDC may approve, decline or request changes. A wider-audience job may be subject to platform verification and moderation and is not automatically a university-partner job.",
      "For a university-linked job seeker, \u2018CDC Curated\u2019 is the default discovery view. It shows jobs selected, approved or featured by that CDC and displays a \u2018CDC Curated\u2019 badge. \u2018All Jobs\u2019 lets the user view other available marketplace listings. The badge indicates the CDC\u2019s curation or approval only; it is not a guarantee of an employer, vacancy, salary, safety or hiring outcome.",
      "Employers must ensure that postings are accurate, current, lawful, non-discriminatory and genuinely available. They must disclose material requirements, location, employment type and application route. SwypeJobs or the relevant CDC may review, edit visibility, reject, pause or remove a listing. Targeting criteria must be job-related and lawful. Gender or other protected-characteristic filters may be used only where lawful, necessary and approved; they must not be used to unlawfully discriminate.",
    ],
  },
  {
    id: "swipes",
    heading: "6. Swipes, matches and applications",
    paragraphs: [
      "A left swipe dismisses a job and may be used to improve your recommendations. A right swipe records interest in that specific job. A right swipe is not a formal application, interview invitation, offer or promise of employment unless the job screen expressly states otherwise. The product will identify what profile details are shared when you swipe right. A full CV, transcript or private contact details are not shared merely because you swiped right, unless you separately choose to share them.",
      "Where the product enables an employer to express interest in a candidate, a mutual match may open a chat. Employers may also message candidates who have swiped right on the relevant job. Users must communicate respectfully and only about legitimate career or recruitment matters. Applying is a separate action; when you apply, you authorize the information and documents shown in the application screen to be sent to the employer or its selected ATS.",
    ],
  },
  {
    id: "ats",
    heading: "7. ATS links and external services",
    paragraphs: [
      "An employer may enter a third-party applicant tracking system (ATS) link, such as Greenhouse, Workday or FlowHCM, and choose to fetch permitted job-description information or complete the posting manually. Imported details must be reviewed by the employer before publication. If an employer routes applications to an external ATS, the job seeker will be shown the destination and any relevant disclosure before continuing. Third-party services are governed by their own terms and privacy policies. SwypeJobs is not responsible for systems it does not operate.",
    ],
  },
  {
    id: "messaging",
    heading: "8. Messaging and paid cold outreach",
    paragraphs: [
      "Messaging is for relevant career and recruitment communication. Employers may contact candidates who have applied, swiped right, matched, or otherwise made themselves available for contact under their settings. Paid cold outreach, where offered, allows an eligible employer to search permitted candidate filters and send a role-specific message with a link to the vacancy. It is subject to fees, usage limits, anti-spam rules, candidate visibility settings, blocking and opt-out controls. It must not be used for unrelated marketing, bulk spam or repeated unwanted contact.",
    ],
  },
  {
    id: "community",
    heading: "9. Feed, Community, events and CDC communications",
    paragraphs: [
      "The Feed and Community are governed by the same professional-use rules as the rest of SwypeJobs. You retain ownership of content you create, but grant SwypeJobs a limited, non-exclusive licence to host, display, reproduce and distribute it as needed to operate the Services and make it visible to the audience you choose. Do not post unlawful, infringing, misleading, hateful, harassing, explicit, fraudulent or confidential material.",
      "All enabled user groups may access the Events area according to their permissions. Events may include university events, employer sessions, webinars and career fairs. Career-fair tools may be marked beta and may change or be unavailable. Registration details may be shared with the organizer and participating employers as explained at registration.",
      "CDC staff may send announcements and surveys and may require a response or acknowledgement for administrative purposes. You must respond accurately where requested. Acknowledgement or survey completion does not create general consent to unrelated marketing or data processing.",
    ],
  },
  {
    id: "placements",
    heading: "10. Internships, placements and international opportunities",
    paragraphs: [
      "SwypeJobs may list or help manage internships, experiential learning, placements, career advising, exchange programmes, summer or winter schools, dual-degree opportunities, scholarships and other international programmes. Information may be supplied by a university, employer or third party. You are responsible for checking eligibility, deadlines, fees, visa conditions and official requirements with the programme provider. SwypeJobs is not an admissions body, scholarship provider, immigration adviser or guarantor of placement. Placement and employment records must be accurate; self-reported outcomes may be distinguished from employer- or CDC-verified outcomes.",
    ],
  },
  {
    id: "ai",
    heading: "11. AI tools and recommendations",
    paragraphs: [
      "SwypeJobs may use automated tools to recommend jobs, identify relevant skills, improve search results or assist with summaries. These tools are advisory and may be inaccurate. Employers and universities remain responsible for decisions about hiring, admission, programme eligibility and student outcomes. Do not treat an automated recommendation as a guarantee or as the sole basis for a consequential decision where applicable law requires human review.",
    ],
  },
  {
    id: "fees",
    heading: "12. Fees and paid services",
    paragraphs: [
      "Core student and alumni access and basic employer participation may be free. Optional paid services may include candidate discovery and cold outreach, promoted jobs, premium analytics, ATS integrations, subscriptions, credits or sponsored campaigns. The applicable price, billing period, included usage, renewal, cancellation, tax and refund terms will be shown at checkout or in an order form before purchase. If a subscription renews automatically, the renewal and cancellation terms will be disclosed before you agree. Organization-specific fees are governed by the relevant written agreement.",
    ],
  },
  {
    id: "prohibited",
    heading: "13. Prohibited conduct",
    paragraphs: [
      "You must not: impersonate another person or organization; create fake accounts or credentials; post fraudulent, misleading, discriminatory or unlawful jobs; misrepresent pay, duties or employer identity; harass, threaten, stalk or spam users; send unrelated or repeated unsolicited messages; scrape, crawl, copy, resell or misuse profiles, CVs, job listings or institutional data; use another person\u2019s information without permission; infringe intellectual property or privacy rights; upload malware; bypass security or access controls; interfere with the Services; or use the platform for unlawful purposes.",
      "Report suspicious jobs, messages or accounts through the in-product reporting tools or hello@swypejobs.app. SwypeJobs may investigate, request verification, remove content, restrict messaging, pause postings or suspend accounts. Where practical, we will notify the affected user; urgent restrictions may be applied to protect users, data or the Services.",
    ],
  },
  {
    id: "privacy",
    heading: "14. Data and privacy",
    paragraphs: [
      "Our Privacy Policy explains what information is collected, how it is used, profile visibility, university and employer access, integrations, retention and privacy choices. University agreements may set additional rules for institutional data. You must use personal information received through SwypeJobs only for the purpose for which it was shared, protect it appropriately and delete or return it when no longer permitted to retain it. Employers may not sell, resell, scrape or reuse candidate data for unrelated purposes.",
    ],
  },
  {
    id: "ip",
    heading: "15. Ownership and intellectual property",
    paragraphs: [
      "SwypeJobs and its licensors own the Services, software, branding, designs and related intellectual property. You receive a limited, revocable, non-transferable right to use the Services for their intended purpose while complying with these Terms. You retain rights to content you submit. You grant SwypeJobs the limited licence described in Section 9 and any additional licence strictly needed to provide a feature you request. You confirm that you have the rights needed to upload and share your content.",
    ],
  },
  {
    id: "termination",
    heading: "16. Availability, suspension and termination",
    paragraphs: [
      "We may update, suspend or discontinue features, including beta features, for operational, security, legal or product reasons. We do not guarantee uninterrupted availability unless a signed agreement says otherwise. We may restrict or terminate access for breach of these Terms, fraud, security risk, unlawful activity, misuse of data, non-payment, legal requirement or an authorized university instruction. You may stop using the Services and request account closure through settings or hello@swypejobs.app.",
      "Closing an account does not automatically delete records that a university, employer or ATS must retain, content already shared with others, or information retained for legal, security or dispute purposes. University data export, return and deletion are governed by the institutional agreement and data processing addendum.",
    ],
  },
  {
    id: "liability",
    heading: "17. Disclaimers and liability",
    paragraphs: [
      "SwypeJobs provides technology that helps people discover opportunities and helps institutions and employers manage career and recruitment activity. Unless a separate written agreement says otherwise, SwypeJobs is not the employer, recruiter of record, university, admissions authority, scholarship provider or immigration adviser. We do not guarantee that a job is open, that a user or employer is genuine, that an application will be reviewed, or that anyone will receive an interview, placement, scholarship or job. Employers make their own hiring decisions and users should verify opportunities before sharing information or accepting an offer.",
      "The Services are provided subject to applicable law. To the extent permitted by law, SwypeJobs excludes implied warranties and is not liable for indirect or consequential loss, loss of profits or loss caused by a third party or external system. Nothing in these Terms limits liability that cannot legally be limited, or removes mandatory privacy, consumer or other statutory rights. Any business-to-business liability cap or indemnity must be set out in the relevant signed agreement and reviewed by counsel.",
    ],
  },
  {
    id: "changes",
    heading: "18. Changes, governing law and contact",
    paragraphs: [
      "We may update these Terms. Material changes will be notified through the Services or by email where appropriate, and renewed acceptance will be requested when required. The \u2018Last updated\u2019 date identifies the current version.",
      "This Agreement shall be governed by and construed in accordance with the laws of the Islamic Republic of Pakistan.",
      "The Parties agree that the courts of competent jurisdiction at Karachi, Sindh, Pakistan, shall have exclusive jurisdiction over any dispute, claim or controversy arising out of or in connection with this Agreement, including its interpretation, performance, breach, termination or validity, subject to applicable laws governing territorial and subject-matter jurisdiction.",
      "Before initiating formal legal proceedings, the Parties shall make reasonable efforts to resolve any dispute through good-faith negotiations between their authorized representatives within thirty (30) days of written notice of the dispute.",
      "Where the dispute remains unresolved, either Party may propose mediation through a mutually agreed independent mediator in Karachi, Sindh. If the dispute remains unresolved following mediation, either Party may approach the competent courts at Karachi.",
      "Nothing in this clause shall prevent either Party from seeking urgent interim or injunctive relief from a court of competent jurisdiction.",
    ],
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-[50vh] bg-white px-5 py-16 text-black">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-black/40">Legal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Terms of Service</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/60">
          The rules for using SwypeJobs as a job seeker, alumnus, employer or university.
        </p>
        <p className="mt-3 text-xs text-black/40">
          Last updated: 19 November 2026 &nbsp;|&nbsp; Website: swypejobs.app
        </p>

        <nav aria-label="Contents" className="mt-10 rounded-xl border border-black/10 bg-black/[0.02] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/40">On this page</p>
          <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-sm text-black/60 sm:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="hover:text-black hover:underline underline-offset-2">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-lg font-semibold tracking-tight">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-relaxed text-black/60">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-black/10 p-5 text-sm leading-relaxed text-black/60">
          Legal notices:{" "}
          <a href="mailto:legal@swypejobs.app" className="underline underline-offset-2 hover:text-black">
            legal@swypejobs.app
          </a>
          . Support:{" "}
          <a href="mailto:hello@swypejobs.app" className="underline underline-offset-2 hover:text-black">
            hello@swypejobs.app
          </a>
          . Website:{" "}
          <a
            href="https://swypejobs.app"
            className="underline underline-offset-2 hover:text-black"
            target="_blank"
            rel="noreferrer"
          >
            https://swypejobs.app
          </a>
          .
        </div>

        <Link href="/" className="mt-8 inline-block text-sm font-medium text-black/50 hover:text-black">
          ← Back home
        </Link>
      </div>
    </main>
  )
}
