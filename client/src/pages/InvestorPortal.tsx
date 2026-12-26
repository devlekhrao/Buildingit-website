import { useState } from "react";
import { SiteChrome } from "@/components/SiteChrome";
import { Link } from "wouter";

const METRICS = [
  { label: "Operating Subsidiaries", value: "07", note: "Across OS, Web, SaaS, AEC & Commerce" },
  { label: "Core Architecture", value: "100%", note: "Unified Empty Identity & Mesh" },
  { label: "Governance", value: "Private", note: "Building It Private Limited" },
];

export default function InvestorPortal() {
  const [requested, setRequested] = useState(false);

  return (
    <SiteChrome>
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-6">
          Capital &amp; Governance
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-display leading-[0.95] text-black max-w-5xl mb-8">
          Investor Portal.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
          Dedicated briefings, subsidiary telemetry, and capital allocation reports for institutional partners and accredited stakeholders of Building It Private Limited.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-black/15 bg-white">
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            className={`p-8 md:p-12 border-b md:border-b-0 ${
              i < 2 ? "md:border-r border-black/15" : ""
            }`}
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-4">
              {m.label}
            </p>
            <p className="text-5xl md:text-6xl font-bold tracking-display text-black mb-3">
              {m.value}
            </p>
            <p className="text-sm text-gray-600">{m.note}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 bg-gray-50 text-black">
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-black/10 p-8 md:p-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-4">
            Data Room Access
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-display leading-tight">
            Request quarterly briefings &amp; subsidiary financials.
          </h2>
        </div>
        <div className="md:col-span-7 p-8 md:p-14 flex flex-col justify-center">
          {requested ? (
            <div className="border border-black bg-white p-8">
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">
                Request Logged
              </p>
              <p className="text-xl font-semibold text-black mb-2">
                Your investor inquiry has been recorded.
              </p>
              <p className="text-sm text-gray-600">
                Our capital relations team will verify your credentials and issue a data-room token.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRequested(true);
              }}
              className="space-y-6 max-w-xl"
            >
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                  Institutional Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="partner@firm.com"
                  className="w-full border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                  Organization / Fund
                </label>
                <input
                  type="text"
                  required
                  placeholder="Fund or Holding Entity"
                  className="w-full border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black"
                />
              </div>
              <div className="flex items-center gap-6">
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3.5 text-xs font-mono uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  Request Access →
                </button>
                <Link
                  href="/apps"
                  className="text-xs font-mono uppercase tracking-widest text-gray-500 hover:text-black"
                >
                  View Portfolio
                </Link>
              </div>
            </form>
          )}
        </div>
      </section>
    </SiteChrome>
  );
}
