import { SiteChrome } from "@/components/SiteChrome";

const BILLING_SECTIONS = [
  {
    id: "subscriptions",
    num: "01",
    title: "Subscriptions & Billing Cycles",
    paragraphs: [
      "Building It Private Limited offers monthly, annual, and custom enterprise subscription plans across Three Pillars, Jyanipur, Grid, FirstFeedback, and Empty OS.",
      "Subscriptions renew automatically at the end of each billing cycle using your designated payment method unless canceled prior to the renewal date. Pricing changes are communicated at least 30 days in advance.",
    ],
  },
  {
    id: "cancellation",
    num: "02",
    title: "Cancellation & Refund Policy",
    paragraphs: [
      "You may cancel your subscription at any time from your workspace billing settings or by contacting billing@buildingit.in. Upon cancellation, your access continues through the end of the current paid billing period.",
      "Except where required by applicable consumer protection law, partial-month or unused-seat refunds are not issued once a billing cycle has commenced. Enterprise Master Services Agreements (MSAs) may specify custom termination terms.",
    ],
  },
  {
    id: "taxation",
    num: "03",
    title: "Taxation, GST & Invoicing",
    paragraphs: [
      "All listed subscription fees are exclusive of applicable Goods and Services Tax (GST), Value-Added Tax (VAT), sales tax, or withholding taxes unless explicitly stated otherwise.",
      "For customers in India, GST is applied at the prevailing statutory rate and itemized on your tax invoice. Business customers must provide a valid GSTIN or Tax ID prior to invoicing to claim input tax credit.",
    ],
  },
];

export default function BillingPolicy() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          Policies · Subscriptions, Cancellation &amp; Taxation
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-display text-black mb-6">
          Subscriptions, Cancellation &amp; Taxation
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          Clear commercial terms governing recurring subscriptions, cancellation windows, refunds, and statutory taxation across Building It Private Limited.
        </p>
      </section>

      <section className="divide-y divide-black/15 bg-white">
        {BILLING_SECTIONS.map((s) => (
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
