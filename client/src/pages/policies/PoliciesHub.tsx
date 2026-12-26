import { Link } from "wouter";
import { SiteChrome } from "@/components/SiteChrome";

const POLICY_DOCS = [
  {
    num: "01",
    title: "Privacy Policy",
    desc: "How buildingit collects, uses, encrypts, exports, and deletes information across all 08 platforms.",
    href: "/privacy",
  },
  {
    num: "02",
    title: "Terms of Service",
    desc: "Operational rules, Empty Account responsibilities, intellectual property, warranties, and liability.",
    href: "/terms",
  },
  {
    num: "03",
    title: "Subscriptions, Cancellation & Taxation",
    desc: "Billing cycles, auto-renewal, cancellation windows, refund eligibility, and GST/tax compliance.",
    href: "/policies/billing",
  },
  {
    num: "04",
    title: "Customer Data & Product Safety",
    desc: "How we engineer safe products (encryption, zero-telemetry, RBAC) and how users should use them safely.",
    href: "/policies/safety",
  },
];

export default function PoliciesHub() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          Building It Private Limited · Legal &amp; Governance
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-display text-black mb-6">
          Policies &amp; Legal
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          Complete legal, billing, taxation, customer data, and product safety documentation governing Building It Private Limited and its operating subsidiaries.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 w-full bg-white">
        {POLICY_DOCS.map((doc, idx) => (
          <Link
            key={doc.num}
            href={doc.href}
            className={`group p-8 md:p-12 border-b border-black/15 ${
              idx % 2 === 0 ? "md:border-r" : ""
            } flex flex-col justify-between min-h-[260px] hover:bg-black hover:text-white transition-colors duration-300`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400 group-hover:text-gray-400">
                Document {doc.num}
              </span>
              <span className="text-sm">→</span>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                {doc.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-300 leading-relaxed">
                {doc.desc}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </SiteChrome>
  );
}
