import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy — swypejobs",
  description: "How we handle personal information across the SwypeJobs career network.",
}

type Section = {
  id: string
  heading: string
  paragraphs: string[]
}

const sections: Section[] = [
  {
    id: "about",
    heading: "About this Privacy Policy",
    paragraphs: [
      "This Privacy Policy explains how SwypeJobs (\u201cSwypeJobs\u201d, \u201cwe\u201d, \u201cus\u201d), collects, uses, stores and shares personal information when you visit swypejobs.app or use our websites, applications, university-branded portals and related services (together, the \u201cServices\u201d). It applies to students and job seekers, alumni, employers and recruiters, university and Career Development Center (CDC) staff, event participants and website visitors.",
      "SwypeJobs connects people with jobs, internships, employers, universities and career services. Features may include swipe-based job discovery, applications, profiles, Feed, Community, messaging, paid recruiter outreach, events and career fairs, surveys, announcements, advising, placement and internship tracking, international opportunities, analytics and integrations. Some features depend on the university or employer configuration.",
    ],
  },
  {
    id: "responsibility",
    heading: "Who is responsible for your information?",
    paragraphs: [
      "Responsibility depends on the activity. SwypeJobs is responsible for account administration, platform operation, security, support, billing and other activities it decides. A university or CDC is responsible for the purposes and use of the student, alumni and institutional records it supplies or manages. An employer is responsible for its recruitment decisions and for candidate information it receives and uses. For university services, SwypeJobs may process information on the university\u2019s instructions under a separate institutional agreement and data processing addendum. The relevant agreement and applicable law determine each party\u2019s role.",
      "The service operator is SwypeJobs. Privacy questions, and general support: hello@swypejobs.app. University records remain under the university\u2019s control as set out in the institutional agreement; SwypeJobs uses them only to provide the agreed services. You retain your rights in profile content you submit, and employers are responsible for recruitment records they control.",
    ],
  },
  {
    id: "collection",
    heading: "Information we collect",
    paragraphs: [
      "Depending on your role and the features you use, we may collect: (a) identity and contact details, such as name, email, phone number and account credentials; (b) university details, such as student or alumni status, department, degree, graduation year and verified academic records; (c) career information, such as skills, work history, interests, certifications, projects, portfolio links and CVs; (d) job activity, including swipes, saved jobs, applications, interview and hiring-stage updates; (e) employer information, such as company details, recruiter identity, vacancies, verification information and hiring activity; (f) communications and content, including messages, Feed and Community posts, comments, event registrations, survey responses and support requests; (g) career-service information, such as advising appointments, internships, experiential learning and placement outcomes; (h) payment and transaction records for paid services; and (i) technical and usage information, such as device, browser, log, diagnostic, cookie and security-event data.",
      "We receive information from you, your university or CDC, employers and their authorized recruiters, connected systems (such as campus single sign-on, student information systems and applicant-tracking systems), service providers, and, where lawful and relevant, public sources. Payment card details are handled by the payment provider where applicable; we do not intend to store full card numbers. We do not request sensitive information such as religion, political views, health information, ethnicity, biometric data or sexual orientation for ordinary profiles or candidate ranking. Any exceptional collection must be necessary, separately explained and legally approved. Gender-based targeting may be used only where lawful and necessary for a specific role.",
    ],
  },
  {
    id: "visibility",
    heading: "University accounts and profile visibility",
    paragraphs: [
      "A university may provide limited information to create or pre-load an account. A pre-loaded account must remain unclaimed and hidden from employers, other users, public profile links, Feed and Community discovery until the person activates it. The activation process should explain what the university supplied and how the account will be used. You can review and update editable profile details; official enrolment, degree or alumni records may need to be corrected by the university.",
      "Your profile visibility is controlled through account settings and the options enabled by your university. Unclaimed university records are hidden. After activation, you can choose the available visibility level. Your university or CDC may still access institutional records and activity needed to provide career services, subject to its agreement, permissions and applicable law. A private profile is not the same as a private institutional record.",
    ],
  },
  {
    id: "use",
    heading: "How we use information",
    paragraphs: [
      "We use information to: create and secure accounts; verify users, alumni and employers; operate university portals; recommend and display jobs; record left and right swipes; process applications; connect candidates and employers; provide messaging; manage employer partnerships; run events, career fairs, surveys and announcements; provide advising and international-opportunity information; track internships and placements; prepare institutional and employer reports; process payments; provide support; prevent fraud, spam and misuse; maintain and improve the Services; and meet legal obligations.",
      "Where the GDPR or another law requiring a lawful basis applies, the basis may include providing a service you request or have agreed to, an institution\u2019s documented instructions or lawful duties, your consent, our legitimate interests in operating and protecting the platform, or compliance with law. We identify the appropriate basis for each activity and seek consent where required. You may withdraw consent where processing relies on it; withdrawal does not affect earlier lawful processing.",
    ],
  },
  {
    id: "jobs",
    heading: "Jobs, swipes, applications and employer access",
    paragraphs: [
      "A left swipe records that you dismissed a particular job and may be used to improve recommendations. A right swipe records interest in that job; it is not, by itself, a formal application or a job offer. Before a right swipe or other interaction shares your information, the interface will explain what the employer can see. A right swipe must not automatically disclose your full CV, transcript, private contact details or unrelated documents. Those materials are shared when you apply, attach them or separately choose to disclose them.",
      "For a university-linked account, the default job view is \u2018CDC Curated\u2019. It shows jobs selected, approved or featured by that CDC and carries a \u2018CDC Curated\u2019 badge. \u2018All Jobs\u2019 may show other opportunities you are eligible to view. The badge identifies the CDC\u2019s selection or approval; it is not a guarantee of the employer, vacancy, compensation or hiring outcome.",
      "Employers can receive candidate information when you apply, choose to share it, express job-specific interest under the disclosed settings, or make your profile discoverable to that employer\u2019s permitted audience.",
      "Employers must use it only for the relevant recruitment purpose. Paid cold outreach may allow verified employers to contact eligible, discoverable candidates about a specific role, subject to your settings, messaging limits and applicable law. You may report, block or opt out of such messages where the feature provides those controls.",
    ],
  },
  {
    id: "sharing",
    heading: "How information is shared",
    paragraphs: [
      "We may share information: (a) with your university or CDC to provide career services and institutional reporting; (b) with an employer when you apply, express interest or make your profile visible under your settings; (c) with other users when you post publicly or participate in Feed, Community or an event; (d) with service providers who host, secure, support or operate the Services under appropriate contractual safeguards; (e) with an ATS or other third party when you choose to connect or submit information through it; (f) with professional advisers, regulators or authorities when reasonably necessary for legal, safety or security reasons; and (g) in connection with a corporate transaction, subject to appropriate safeguards and notice where required.",
      "We do not sell or rent personal information, CVs, private messages or university records. We do not provide student or alumni lists to advertisers or data brokers for their own marketing. Employers may not scrape, resell, export for unrelated use or build an off-platform database from SwypeJobs information.",
    ],
  },
  {
    id: "messaging",
    heading: "Messaging, Feed, Community and events",
    paragraphs: [
      "Messages are available to the people participating in the conversation and authorized systems needed to deliver and protect the service. CDC staff can contact students, alumni and employers for institutional career-service purposes; this does not give every CDC staff member unrestricted access to every private conversation. We may review content when needed to investigate a report, enforce our rules, protect users or comply with law.",
      "Content you publish to Feed, Community, public profiles, event pages or comments may be visible to the audience shown in the product. Do not post confidential, sensitive or third-party information without permission. Event and career-fair registrations may be shared with the organizer and participating employers as explained at registration. CDC announcements and surveys may record delivery, views, responses or acknowledgement for institutional administration; acknowledging an announcement or completing a survey is not blanket consent to unrelated data use or marketing.",
    ],
  },
  {
    id: "integrations",
    heading: "ATS, SSO and other integrations",
    paragraphs: [
      "Campus SSO and approved student-system integrations may exchange identity, affiliation and approved academic or institutional fields. Employer ATS integrations may let an authorized recruiter import job-description details or send application information and status updates to systems such as Greenhouse, Workday or FlowHCM. The employer is responsible for its ATS account and its handling of information after transfer. Before you continue to an external application or submit information to an ATS, SwypeJobs will identify the external destination so you can review its privacy terms. Third-party services are governed by their own terms and privacy notices.",
    ],
  },
  {
    id: "ai",
    heading: "AI, recommendations and analytics",
    paragraphs: [
      "We may use automated tools to recommend jobs, highlight skills, rank search relevance or summarize information to help users navigate the Services. These tools may use profile, job and activity information. Recommendations may be incomplete or inaccurate and are not a guarantee of suitability. Employers remain responsible for hiring decisions; AI tools must not be treated as the sole basis for a decision with a significant effect on a person where applicable law restricts that use.",
      "We do not use private CVs, applications, messages or university records to train general-purpose AI models or create unrelated commercial data products unless we first provide a separate notice, obtain any required permissions and secure written university approval where institutional data is involved. We may use appropriately aggregated or de-identified information to understand platform usage and improve services, provided it cannot reasonably identify a person.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies, security and retention",
    paragraphs: [
      "We use essential cookies and similar technologies to keep you signed in, protect accounts and remember settings. With required consent, we may use analytics or optional technologies to understand usage and improve the website. You can manage optional cookies through our cookie controls or browser settings; disabling essential cookies may affect functionality.",
      "We use reasonable technical and organizational safeguards, such as access controls, encryption in transit, logging, backups and vulnerability management. If a personal-data incident occurs, we will assess it and notify affected institutions, individuals or authorities where required by law or contract. No online service can guarantee absolute security. Please protect your credentials and report suspected account misuse promptly.",
      "We retain information for as long as needed for the purposes described, your account and service relationship, university or employer instructions, legal obligations, dispute resolution and security. Retention periods may differ by data type and institutional agreement. When information is no longer needed, we delete or de-identify it where practicable. Some records may remain with a university, employer or ATS under its own retention rules.",
    ],
  },
  {
    id: "rights",
    heading: "Your choices and privacy rights",
    paragraphs: [
      "You can review and update many profile details, change available visibility settings, manage communication preferences, block or report users, and request account closure through the Services or by contacting us. Depending on applicable law, you may also have rights to access, correct, delete, restrict or object to processing, receive a portable copy, withdraw consent, or complain to a privacy regulator. These rights may be subject to legal exceptions and the role of the university or employer that controls the relevant record. Send requests to privacy@swypejobs.app. To protect your information, we may need to verify your identity and may refer requests concerning university-controlled records to your university or CDC. We will respond within the time required by applicable law.",
    ],
  },
  {
    id: "transfers",
    heading: "International transfers, age and changes",
    paragraphs: [
      "The Services may be hosted or supported in more than one country. Where information is transferred internationally, we will use the safeguards required by applicable law and any relevant institutional agreement. The approved hosting region and subprocessors should be described in the applicable university agreement or security documentation.",
      "The Services are intended for people aged 18 or older. A person under 18 may use them only where SwypeJobs has expressly enabled an approved university-supervised arrangement, required parent or guardian authorization has been obtained, and applicable law permits it.",
      "We may update this Policy as the Services or laws change. We will post the updated version and revise the \u2018Last updated\u2019 date. If a change materially affects your rights or requires renewed consent, we will provide additional notice or ask you to take the required action.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-[50vh] bg-white px-5 py-16 text-black">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-black/40">Legal</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/60">
          How we handle personal information across the SwypeJobs career network.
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
          Privacy requests:{" "}
          <a href="mailto:privacy@swypejobs.app" className="underline underline-offset-2 hover:text-black">
            privacy@swypejobs.app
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
