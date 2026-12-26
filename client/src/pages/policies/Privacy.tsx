import { SiteChrome } from "@/components/SiteChrome";

const SECTIONS = [
  {
    id: "scope",
    num: "01",
    title: "Scope, Holding Structure & Applicability",
    paragraphs: [
      "This Privacy Policy governs personal data processed by Building It Private Limited ('BuildingIt', 'we', 'us', or 'our'), operating as a holding company together with its subsidiaries, affiliates, and nine (9) applications published under the BuildingIt ecosystem (collectively, the 'Services'). Central notices, updates, and archived versions are maintained at policies.buildingit.in.",
      "Where an individual application has specialized data flows—such as financial transactions, conversational AI features, or managed accounts—an App-Specific Privacy Addendum supplements this policy. If a conflict arises between this policy and an app-specific notice or an executed enterprise Data Processing Addendum (DPA), the more protective or contractually controlling instrument governs.",
      "This policy does not cover the independent privacy practices of third-party websites, payment networks, external developers, or linked services that do not incorporate this policy.",
    ],
  },
  {
    id: "portfolio-matrix",
    num: "02",
    title: "Portfolio Matrix (BuildingIt & Nine Applications)",
    paragraphs: [
      "BuildingIt Core (Holding Portal & Identity · BuildingIt / Empty SSO) — policies.buildingit.in/privacy",
      "Empty OS (Cloud Operating System · Personal & Org Managed), Black Hole Browser (Zero-Telemetry Web Runtime · Ephemeral / Signed-in), Three Pillars (Enterprise SaaS & Capital · Org Managed / SSO), Jyanipur (Construction Tech & Media · Org Managed / Field), ZX (Digital Networks & Social · BuildingIt Account), Grid (Digital Commerce & Mesh · Verified Account), FirstFeedback (Customer Intelligence · Personal & Org Managed), givemetea* (Consumer & Digital Experience · Signed-in & Guest), and Bitmate (Developer & Digital Tools · BuildingIt Account).",
    ],
  },
  {
    id: "information-we-collect",
    num: "03",
    title: "Information We Collect",
    paragraphs: [
      "3.1 Information You Create or Provide: Account & Profile Details (name, display handle, email, phone, password/passkey credentials, recovery details); Billing & Verification Records (payment tokens, billing address, tax/GST identifiers, invoices); User Content & Communications (documents, blueprints, messages, prompts, uploads, and support tickets).",
      "3.2 Information Collected Automatically: Apps, Browsers & Devices (IP address, OS, hardware model, browser type/language, app build version, crash reports, diagnostic telemetry, referrer URLs, timestamps); Unique Identifiers & Storage (HTTP cookies, local storage, session caches, SDK IDs); Activity & Interaction Data; and Communication Metadata.",
      "3.3 Location Information & 3.4 External Sources: Approximate location derived from IP address for regional content, tax compliance, and fraud defense. Precise location is collected only when enabled by device/app permissions. We may also receive limited data from public sources, threat-intelligence feeds, and enterprise domain administrators.",
    ],
  },
  {
    id: "purposes-and-legal-bases",
    num: "04",
    title: "Purposes & Legal Bases for Processing",
    paragraphs: [
      "We process personal data strictly for specified, explicit, and legitimate purposes aligned with the Digital Personal Data Protection Act, 2023 (DPDP Act, 2023) and international frameworks: Service Delivery, Maintenance & Reliability, Safety/Security & Abuse Prevention, Product R&D & Analytics, Personalization (with granular consent), and Communications & Statutory Compliance.",
      "We do not use sensitive personal data (such as health, biometric, financial, or religious/political indicators) for targeted advertising without explicit, affirmative consent where permitted by law.",
    ],
  },
  {
    id: "cross-app-boundaries",
    num: "05",
    title: "Cross-Application Boundaries & User Controls",
    paragraphs: [
      "Operating nine applications under one holding company does not authorize silent, unrestricted data commingling. Cross-app linking, history retention, AI context sharing, and personalization are governed by explicit account and app-level toggles.",
      "You have full access to Account & Profile Controls, Activity & History Controls, Consent Withdrawal, Portability & Deletion (export machine-readable archives or request full BuildingIt Account erasure), and Browser & OS Controls.",
    ],
  },
  {
    id: "sharing-and-disclosures",
    num: "06",
    title: "Sharing, Disclosures & Managed Accounts",
    paragraphs: [
      "We disclose personal data only: (a) with your direction or consent; (b) with Organization & Domain Administrators for enterprise-managed accounts; (c) with BuildingIt affiliates and vetted subprocessors bound by written confidentiality and security obligations; (d) for legal, regulatory, or safety disclosures; or (e) in corporate transactions subject to confidentiality safeguards.",
    ],
  },
  {
    id: "transfers-retention-security",
    num: "07",
    title: "International Transfers, Retention & Security",
    paragraphs: [
      "Data may be hosted and processed in India or other jurisdictions with contractual clauses, encryption, and access controls. We retain personal data only as long as necessary to provide Services, honor deletion requests, or satisfy statutory and tax duties.",
      "Our security program incorporates transport encryption (TLS), encryption at rest, role-based access control, multi-factor authentication, continuous monitoring, and incident response aligned with CERT-In.",
    ],
  },
  {
    id: "children-and-changes",
    num: "08",
    title: "Children, Sensitive Data & Policy Changes",
    paragraphs: [
      "Where an application is restricted to adults or requires verifiable parental/guardian consent under applicable law, we enforce age-gating and prohibit behavioral tracking on verified minor profiles.",
      "We may revise this policy periodically. Material changes will be announced on policies.buildingit.in prior to or upon their effective date, with prior versions retained in our archive.",
    ],
  },
  {
    id: "grievance-and-contact",
    num: "09",
    title: "Rights Exercise, Grievance Redressal & Contact",
    paragraphs: [
      "General Privacy Support: privacy@buildingit.in / policies.buildingit.in/support (Target SLA: 5–10 business days).",
      "Grievance Officer (India): grievance@buildingit.in · Building It Private Limited (Within statutory window).",
      "Data Protection Officer / Legal: dpo@buildingit.in / legal@buildingit.in (Per applicable law).",
    ],
  },
  {
    id: "regulatory-references",
    num: "10",
    title: "Regulatory References",
    paragraphs: [
      "1. Digital Personal Data Protection Act, 2023 (India) & associated rules.",
      "2. Indian Computer Emergency Response Team (CERT-In) Information Security Directions & incident reporting framework.",
    ],
  },
];

export default function Privacy() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          POLICIES.BUILDINGIT.IN · Effective 26 December 2026 · Version 1.0
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-display text-black mb-6">
          BuildingIt Privacy Policy
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          When you use BuildingIt and our nine (9) applications, you entrust us with information. This Privacy Policy explains what we collect, why we process it, when we share it, how we protect it, and how you can review, export, restrict, withdraw consent for, or delete your data.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 w-full bg-white">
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

        <div className="lg:col-span-8 divide-y divide-black/15">
          {SECTIONS.map((s, i) => (
            <article key={s.id} id={s.id} className="p-8 md:p-12 lg:p-16 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                  Section {s.num}
                </span>
                <svg viewBox="0 0 80 32" className="w-20 h-8" fill="none">
                  {i % 2 === 0 ? (
                    <>
                      <circle cx="16" cy="16" r="10" stroke="black" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 3">
                        <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="12s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="16" cy="16" r="4" fill="black" />
                    </>
                  ) : (
                    <>
                      <rect x="10" y="10" width="16" height="14" rx="3" stroke="black" strokeWidth="1.5" />
                      <path d="M14 10V7C14 4.8 15.8 3 18 3C20.2 3 22 4.8 22 7V10" stroke="black" strokeWidth="1.5" />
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
