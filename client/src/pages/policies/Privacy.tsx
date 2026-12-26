import { SiteChrome } from "@/components/SiteChrome";

const SECTIONS = [
  {
    id: "introduction",
    num: "01",
    title: "Introduction & Scope",
    paragraphs: [
      "When you use our services, you're trusting us with your information. We understand this is a big responsibility and work hard to protect your information and put you in control.",
      "This Privacy Policy is meant to help you understand what information Building It Private Limited ('buildingit', 'we', 'us') collects, why we collect it, and how you can update, manage, export, and delete your information across our ecosystem: Empty OS, Black Hole Browser, Three Pillars, Jyanipur, ZX, Grid, and FirstFeedback.",
      "You can use our services in a variety of ways to manage your privacy—by signing in with an Empty Account, using services signed out, or running Black Hole Browser in zero-telemetry ephemeral mode.",
    ],
  },
  {
    id: "information-we-collect",
    num: "02",
    title: "Information buildingit Collects",
    paragraphs: [
      "Things You Create or Provide to Us: When you create an Empty Account, you provide personal information including your name, email address, and cryptographic credentials. We also collect content you create, upload, or receive—such as construction blueprints on Jyanipur, enterprise records on Three Pillars, or feedback on FirstFeedback.",
      "Your Apps, Browsers & Devices: We collect information about the apps, browsers, and devices you use to access cloud-hosted services, including unique identifiers, OS version, IP address, crash reports, system activity, and referrer URLs. In Black Hole Browser, local browsing history and session state remain isolated in volatile memory.",
      "Your Activity & Location: Depending on your settings, we collect activity such as search queries, workspace interactions, purchase activity on Grid, and approximate location (derived from IP address or device sensors when enabled).",
    ],
  },
  {
    id: "why-we-collect",
    num: "03",
    title: "Why buildingit Collects Data",
    paragraphs: [
      "Provide, Maintain & Improve Services: We use information to deliver our services, authenticate Empty Account sessions, track outages, troubleshoot bugs, and develop new capabilities.",
      "Super-Intelligence & Personalisation: Where enabled by you or your workspace administrator, we use structured data to power domain-specific intelligence, predictive workflows, and personalized recommendations. We do not use private enterprise workspace data to train public foundation models without explicit opt-in.",
      "Measure Performance, Communicate & Protect: We analyze aggregated usage to improve product design, send security alerts or service announcements, and detect fraud, spam, malware, and abuse.",
    ],
  },
  {
    id: "privacy-controls",
    num: "04",
    title: "Your Privacy Controls",
    paragraphs: [
      "You have choices regarding the information we collect and how it's used. Through your Empty Account, you can review and adjust activity controls, personalisation settings, and connected third-party apps.",
      "Signed-Out & Browser Controls: Even when signed out, you can configure your browser to block cookies, clear local storage, or use Black Hole Browser for zero-telemetry execution.",
    ],
  },
  {
    id: "export-and-delete",
    num: "05",
    title: "Exporting, Removing & Deleting Your Information",
    paragraphs: [
      "You can export a copy of content in your Empty Account at any time if you want to back it up or use it with a service outside of buildingit.",
      "To delete your information, you can delete specific content from individual apps, remove activity items, delete specific subsidiary products, or delete your entire Empty Account.",
    ],
  },
  {
    id: "sharing-information",
    num: "06",
    title: "Sharing Your Information",
    paragraphs: [
      "We do not sell your personal information to third parties. We share personal information outside of buildingit only in the following cases:",
      "With Your Consent & Domain Administrators: We share data when you explicitly direct us to, or with your organization's domain administrator if you use an enterprise-managed account (such as Three Pillars or Jyanipur).",
      "For External Processing & Legal Reasons: We provide information to trusted infrastructure subprocessors bound by strict confidentiality agreements, or when required by applicable law, regulation, legal process, or enforceable governmental request.",
    ],
  },
  {
    id: "keeping-secure",
    num: "07",
    title: "Keeping Your Information Secure",
    paragraphs: [
      "All buildingit products are built with strong security features that continuously protect your information. We use TLS 1.3 encryption in transit, AES-256 encryption at rest, and hardware-backed cryptographic keys for Empty Accounts.",
      "We restrict access to personal information to buildingit employees, contractors, and agents who need that information to process it and are subject to strict contractual confidentiality obligations.",
    ],
  },
  {
    id: "retaining-information",
    num: "08",
    title: "Retaining Your Information",
    paragraphs: [
      "We retain data for different periods depending on what it is, how we use it, and how you configure your settings. Some data you can delete whenever you like; other data is deleted or anonymized automatically after a set period.",
      "Some data is retained longer when necessary for legitimate business or legal purposes, such as security, fraud prevention, or financial record-keeping. Ephemeral sessions in Black Hole Browser are purged immediately upon exit.",
    ],
  },
  {
    id: "compliance-and-transfers",
    num: "09",
    title: "Compliance, Data Transfers & Updates",
    paragraphs: [
      "We maintain distributed servers around the world and apply the same protections described in this policy regardless of where your information is processed, complying with applicable legal frameworks and cooperating with data protection regulators.",
      "We may update this Privacy Policy from time to time. We will not reduce your rights without your explicit consent and will provide prominent notice of significant changes. Contact privacy@buildingit.in for inquiries.",
    ],
  },
  {
    id: "key-terms",
    num: "10",
    title: "Key Terms & Definitions",
    paragraphs: [
      "Affiliates: Entities belonging to the Building It Private Limited group. Algorithm: A process or set of rules followed by a computer in performing problem-solving operations.",
      "Application Data Cache & Browser Web Storage: Local repositories on a device enabling faster loading and offline operation. Cookies & Pixel Tags: Small files or tags used to recognize browsers and measure interactions.",
      "Empty Account: Unified cryptographic identity across buildingit. IP Address & Referrer URL: Network identifiers and origin URLs transmitted during web requests. Personal Information: Data that personally identifies you, such as name, email, or billing details.",
    ],
  },
];

export default function Privacy() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          Legal Protocol · Effective December 2026
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-display text-black mb-6">
          Privacy Policy
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          Comprehensive data governance, zero-telemetry commitments, cryptographic security standards, and user rights across Building It Private Limited and all 07 subsidiary platforms.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 w-full bg-white">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/15 p-8 md:p-12">
          <div className="lg:sticky lg:top-28 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4">
              Contents
            </p>
            <ul className="space-y-3 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-center gap-3 text-gray-600 hover:text-black transition-colors"
                  >
                    <span className="text-xs text-gray-400">{s.num}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Detailed Legal Sections */}
        <div className="lg:col-span-8 divide-y divide-black/15">
          {/* Animated Monochrome SVG Header */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col items-center text-center bg-gray-50/50">
            <svg
              viewBox="0 0 260 140"
              className="w-64 h-36 mb-6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="130" cy="70" r="52" stroke="black" strokeOpacity="0.1" strokeWidth="1.5" strokeDasharray="4 4">
                <animateTransform attributeName="transform" type="rotate" from="0 130 70" to="360 130 70" dur="28s" repeatCount="indefinite" />
              </circle>
              <path
                d="M130 26L164 40V68C164 91 149 110 130 118C111 110 96 91 96 68V40L130 26Z"
                fill="black"
              />
              <path
                d="M120 70L127 77L142 62"
                stroke="white"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g>
                <circle cx="62" cy="68" r="16" fill="white" stroke="black" strokeWidth="2" />
                <line x1="73" y1="79" x2="84" y2="90" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3.5s" repeatCount="indefinite" />
              </g>
              <g>
                <rect x="184" y="54" width="28" height="22" rx="4" fill="white" stroke="black" strokeWidth="2" />
                <path d="M184 58L198 68L212 58" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="4s" repeatCount="indefinite" />
              </g>
            </svg>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
              buildingit Privacy Policy
            </p>
            <p className="text-lg sm:text-xl font-medium text-black max-w-xl">
              When you use our services, you&apos;re trusting us with your information. We engineer zero-telemetry and cryptographic controls to keep you in control.
            </p>
          </div>

          {SECTIONS.map((s, i) => (
            <article key={s.id} id={s.id} className="p-8 md:p-12 lg:p-16 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                  Section {s.num}
                </span>
                <svg viewBox="0 0 80 32" className="w-20 h-8" fill="none">
                  {i % 3 === 0 && (
                    <>
                      <circle cx="16" cy="16" r="10" stroke="black" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 3">
                        <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="12s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="16" r="4" fill="black" />
                      <line x1="30" y1="16" x2="68" y2="16" stroke="black" strokeOpacity="0.25" strokeWidth="1.5" />
                      <circle cx="68" cy="16" r="3" fill="black">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="2.2s" repeatCount="indefinite" />
                      </circle>
                    </>
                  )}
                  {i % 3 === 1 && (
                    <>
                      <rect x="10" y="10" width="16" height="14" rx="3" stroke="black" strokeWidth="1.5" />
                      <path d="M14 10V7C14 4.8 15.8 3 18 3C20.2 3 22 4.8 22 7V10" stroke="black" strokeWidth="1.5" />
                      <line x1="34" y1="16" x2="68" y2="16" stroke="black" strokeOpacity="0.25" strokeWidth="1.5" />
                      <circle cx="52" cy="16" r="3" fill="black">
                        <animateTransform attributeName="transform" type="translate" values="-8 0; 8 0; -8 0" dur="3s" repeatCount="indefinite" />
                      </circle>
                    </>
                  )}
                  {i % 3 === 2 && (
                    <>
                      <rect x="10" y="8" width="24" height="16" rx="8" stroke="black" strokeWidth="1.5" />
                      <circle cx="26" cy="16" r="5" fill="black">
                        <animate attributeName="cx" values="18;26;18" dur="3.2s" repeatCount="indefinite" />
                      </circle>
                      <line x1="42" y1="16" x2="68" y2="16" stroke="black" strokeOpacity="0.25" strokeWidth="1.5" />
                    </>
                  )}
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-black">
                {s.title}
              </h2>
              <div className="space-y-4 text-base text-gray-700 leading-relaxed">
                {s.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteChrome>
  );
}
