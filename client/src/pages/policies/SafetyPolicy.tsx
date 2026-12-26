import { SiteChrome } from "@/components/SiteChrome";

const SAFETY_SECTIONS = [
  {
    id: "customer-data",
    num: "01",
    title: "Customer Data Governance",
    paragraphs: [
      "Your organization retains 100% ownership of all customer data, project blueprints, financial ledgers, and feedback payloads processed within buildingit platforms.",
      "We isolate tenant workspaces logically and cryptographically, ensuring one customer's data is never accessible to another or used to train public foundation models without explicit opt-in.",
    ],
  },
  {
    id: "how-we-make-safe",
    num: "02",
    title: "How We Make Our Products Safe to Use",
    paragraphs: [
      "End-to-End Transport & Storage Encryption: All traffic is encrypted via TLS 1.3+ and stored at rest using AES-256.",
      "Zero-Telemetry & Memory Isolation: Black Hole Browser executes sessions in isolated volatile memory with zero persistent browsing telemetry.",
      "Continuous Threat Defense: Automated anomaly detection, rate-limiting, least-privilege RBAC, and immutable audit logs protect every Empty Account and enterprise workspace.",
    ],
  },
  {
    id: "how-users-stay-safe",
    num: "03",
    title: "How Users Need to Use Our Products Safely",
    paragraphs: [
      "Protect Your Empty Account: Use strong, unique credentials or hardware passkeys, enable multi-factor authentication, and never share recovery keys.",
      "Verify AI & Automated Outputs: Always independently review super-intelligence or automated recommendations before relying on them for structural engineering, financial, or legal decisions.",
      "Report Vulnerabilities: If you discover a security issue or suspect unauthorized access, report it immediately to security@buildingit.in.",
    ],
  },
];

export default function SafetyPolicy() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          Policies · Customer Data &amp; Product Safety
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-display text-black mb-6">
          Customer Data &amp; Product Safety
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          How Building It Private Limited engineers secure systems—and the shared responsibilities that keep your account, data, and teams safe.
        </p>
      </section>

      <section className="divide-y divide-black/15 bg-white">
        {SAFETY_SECTIONS.map((s) => (
          <article key={s.id} className="p-8 md:p-12 lg:p-16 max-w-4xl space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Section {s.num}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-black">
              {s.title}
            </h2>
            <div className="space-y-4 text-base text-gray-700 leading-relaxed">
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
    </SiteChrome>
  );
}
