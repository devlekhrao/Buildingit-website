import { SiteChrome } from "@/components/SiteChrome";

const SECTIONS = [
  {
    id: "whats-covered",
    num: "01",
    title: "What's Covered in These Terms",
    paragraphs: [
      "We know it's tempting to skip these Terms of Service, but it's important to establish what you can expect from us as you use buildingit services, and what we expect from you.",
      "These Terms of Service reflect the way Building It Private Limited's business works, the laws that apply to our company, and our commitment to building unified super-intelligence across every business domain. They define your relationship with us as you interact with Empty OS, Black Hole Browser, Three Pillars, Jyanipur, ZX, Grid, and FirstFeedback.",
      "Understanding these terms is important because, by accessing or using our services, you're agreeing to these terms. Besides these terms, we also publish a Privacy Policy. Although it's not part of these terms, we encourage you to read it to better understand how you can update, manage, export, and delete your information.",
    ],
  },
  {
    id: "service-provider-and-age",
    num: "02",
    title: "Service Provider & Age Requirements",
    paragraphs: [
      "Service Provider: buildingit services are provided by, and you're contracting with, Building It Private Limited, organized and operating under applicable corporate and technology laws.",
      "Age Requirements: If you're under the age required to manage your own Empty Account, you must have your parent or legal guardian's permission to use an Empty Account. Please have your parent or legal guardian read these terms with you.",
      "If you're a parent or legal guardian, and you allow your child to use the services, then these terms apply to you and you're responsible for your child's activity on the services.",
    ],
  },
  {
    id: "what-you-can-expect",
    num: "03",
    title: "What You Can Expect From Us",
    paragraphs: [
      "Provide a Broad Range of Useful Services: We provide apps and operating systems (Empty OS, Black Hole Browser), enterprise & construction platforms (Three Pillars, Jyanipur), digital networks & commerce (ZX, Grid), and customer intelligence (FirstFeedback). Our services are designed to work together seamlessly.",
      "Develop, Improve, and Update Services: We are constantly developing new technologies, including super-intelligence and machine learning capabilities, to improve our services. We may add or remove features, adjust limits, or release automatic software updates.",
      "If we make material changes that negatively impact your use of our services or if we stop offering a service, we will provide you with reasonable advance notice (except in urgent security or legal situations) and an opportunity to export your content.",
    ],
  },
  {
    id: "what-we-expect",
    num: "04",
    title: "What We Expect From You",
    paragraphs: [
      "Follow These Terms & Respect Others: Your permission to use our services continues as long as you comply with these terms and any service-specific additional terms. You must comply with applicable laws (including export control, sanctions, and anti-money laundering laws) and respect the privacy and intellectual property rights of others.",
      "Do Not Abuse Our Services: You must not introduce malware, spam, hack, bypass protective measures, jailbreak or prompt-inject AI systems outside authorized bug-testing programs, create fake accounts, or reverse-engineer our proprietary models and software to extract trade secrets.",
      "Permission to Use Your Content (Licence): Your content remains yours. You grant buildingit a worldwide, non-exclusive, royalty-free licence to host, reproduce, distribute, communicate, and use your content solely for operating, improving, and securing the services you use. This licence lasts for as long as your content is protected by intellectual property rights.",
    ],
  },
  {
    id: "using-services",
    num: "05",
    title: "Using buildingit Services",
    paragraphs: [
      "Your Empty Account: You are responsible for what you do with your Empty Account, including taking reasonable steps to keep your credentials and cryptographic keys secure.",
      "Using Services on Behalf of an Organisation: To use our services (such as Three Pillars or Jyanipur) on behalf of a business or organization, an authorized representative must agree to these terms. Your organization's administrator may assign an account and manage access or rules.",
      "Service-Related Communications & Network Costs: We may send service announcements and administrative notices. Our services may use mobile, Wi-Fi, or other network connections, and you are responsible for any carrier or data charges.",
    ],
  },
  {
    id: "content-in-services",
    num: "06",
    title: "Content in buildingit Services",
    paragraphs: [
      "Your Content: Some services allow you to generate original content. buildingit will not claim ownership over that content. If you believe someone is infringing your intellectual property rights, you may send us notice at legal@buildingit.in.",
      "buildingit Content: Our services include content, visual illustrations, and monochrome brand marks belonging to buildingit. You may not remove, obscure, or alter any of our branding, logos, or legal notices.",
      "Other Content: Some services give you access to content belonging to other people or organizations. You may not use that content without their permission or as allowed by law.",
    ],
  },
  {
    id: "software-licence",
    num: "07",
    title: "Software in buildingit Services",
    paragraphs: [
      "Some of our services include downloadable or preloaded software (such as Black Hole Browser or Empty OS components). We give you a worldwide, non-exclusive, royalty-free, personal, and non-assignable licence to use that software as part of the services.",
      "Some of our services include software offered under open-source licence terms that we make available to you. You may not copy, modify, distribute, sell, or lease any proprietary part of our services or software.",
    ],
  },
  {
    id: "problems-and-disagreements",
    num: "08",
    title: "Warranty, Disclaimers & Liabilities",
    paragraphs: [
      "Warranty & Disclaimers: We provide our services using reasonable skill and care. Other than the express commitments in these terms or service-specific terms, we do not make specific promises about reliability, availability, or suitability for medical, legal, financial, or structural engineering advice.",
      "Liabilities (All Users): These terms do not limit liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence, gross negligence, or willful misconduct.",
      "Liabilities (Business Users & Organisations): Business users and organizations agree to indemnify buildingit for third-party legal proceedings arising from unlawful use or breach of these terms. buildingit is not responsible for loss of profits, revenues, business opportunities, goodwill, or indirect/consequential loss. Total liability is limited to the greater of US$500 or 125% of the fees paid in the 12 months before the breach.",
    ],
  },
  {
    id: "taking-action-and-disputes",
    num: "09",
    title: "Taking Action, Termination & Governing Law",
    paragraphs: [
      "Removing Content & Suspending Access: If we reasonably believe your content breaches these terms, violates law, or could harm users or buildingit, we reserve the right to take down content or suspend/terminate your Empty Account, with advance notice where reasonably possible.",
      "Settling Disputes & Governing Law: These terms and all disputes arising out of or relating to them are governed by applicable laws without regard to conflict-of-law rules. For legal notices, contact legal@buildingit.in.",
    ],
  },
  {
    id: "about-these-terms",
    num: "10",
    title: "About These Terms",
    paragraphs: [
      "By law, you have certain rights that cannot be limited by a contract like these terms of service. These terms are in no way intended to restrict those rights.",
      "If these terms conflict with service-specific additional terms, the additional terms will govern for that service. If a particular term is not valid or enforceable, this will not affect any other terms.",
      "We may update these terms to reflect changes in our services, legal requirements, or to prevent abuse. If you do not agree to updated terms, you should remove your content and stop using the services.",
    ],
  },
  {
    id: "definitions",
    num: "11",
    title: "Definitions",
    paragraphs: [
      "Affiliate: An entity that belongs to the buildingit group of companies. Business User: An individual or entity who is not a consumer. Consumer: An individual who uses buildingit services for personal, non-commercial purposes.",
      "Copyright & IP Rights: Legal rights over original works, inventions, designs, and trademarks. Disclaimer: A statement that limits someone's legal responsibilities. Indemnity: A contractual obligation to compensate losses from legal proceedings.",
      "Liability: Losses from any type of legal claim (contract, tort, or otherwise). Organisation: A legal entity such as a corporation, non-profit, or school. Services: Empty OS, Black Hole Browser, Three Pillars, Jyanipur, ZX, Grid, FirstFeedback, and related platforms.",
    ],
  },
];

export default function Terms() {
  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
          Governance · Effective December 2026
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-display text-black mb-6">
          Terms of Service
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
          Operational framework, licensing parameters, intellectual property rights, and liability standards governing Building It Private Limited and all 07 subsidiary platforms.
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
              <rect x="102" y="24" width="56" height="84" rx="8" fill="white" stroke="black" strokeWidth="2" />
              <line x1="114" y1="44" x2="146" y2="44" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="114" y1="58" x2="146" y2="58" stroke="black" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
              <line x1="114" y1="70" x2="138" y2="70" stroke="black" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
              <circle cx="130" cy="90" r="9" fill="black" />
              <g>
                <line x1="176" y1="52" x2="212" y2="52" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <line x1="194" y1="44" x2="194" y2="104" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <line x1="182" y1="104" x2="206" y2="104" stroke="black" strokeWidth="2" strokeLinecap="round" />
                <path d="M176 52L168 74H184L176 52Z" fill="black" />
                <path d="M212 52L204 74H220L212 52Z" fill="black" />
                <animateTransform attributeName="transform" type="rotate" values="-3 194 52; 3 194 52; -3 194 52" dur="4.5s" repeatCount="indefinite" />
              </g>
              <g>
                <circle cx="66" cy="64" r="16" fill="white" stroke="black" strokeWidth="2" />
                <line x1="77" y1="75" x2="88" y2="86" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3.5s" repeatCount="indefinite" />
              </g>
            </svg>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
              buildingit Terms of Service
            </p>
            <p className="text-lg sm:text-xl font-medium text-black max-w-xl">
              Clear operational rules, cryptographic ownership, and enterprise standards across every buildingit platform.
            </p>
          </div>

          {SECTIONS.map((s, i) => (
            <article key={s.id} id={s.id} className="p-8 md:p-12 lg:p-16 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                  Section {s.num}
                </span>
                <svg viewBox="0 0 80 32" className="w-20 h-8" fill="none">
                  {i % 2 === 0 ? (
                    <>
                      <rect x="8" y="6" width="16" height="20" rx="2" stroke="black" strokeWidth="1.5" />
                      <line x1="12" y1="12" x2="20" y2="12" stroke="black" strokeWidth="1.5" />
                      <line x1="12" y1="17" x2="18" y2="17" stroke="black" strokeOpacity="0.4" strokeWidth="1.5" />
                      <circle cx="52" cy="16" r="8" stroke="black" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 3">
                        <animateTransform attributeName="transform" type="rotate" from="0 52 16" to="360 52 16" dur="10s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="52" cy="16" r="3" fill="black" />
                    </>
                  ) : (
                    <>
                      <circle cx="16" cy="16" r="4" fill="black" />
                      <circle cx="40" cy="16" r="4" fill="black">
                        <animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="64" cy="16" r="4" fill="black" />
                      <line x1="20" y1="16" x2="36" y2="16" stroke="black" strokeOpacity="0.3" strokeWidth="1.5" />
                      <line x1="44" y1="16" x2="60" y2="16" stroke="black" strokeOpacity="0.3" strokeWidth="1.5" />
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
