import { SiteChrome } from "@/components/SiteChrome";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

const PRINCIPLES = [
  {
    id: "01",
    title: "Zero Fragmentation",
    desc: "We reject isolated point-solutions. Every subsidiary shares the Empty cryptographic identity layer and unified infrastructure primitives.",
  },
  {
    id: "02",
    title: "Super-Intelligence Layer",
    desc: "Our vision is a unified super-intelligence application embedded across every business domain—from construction sites to enterprise capital.",
  },
  {
    id: "03",
    title: "Long-Term Horizons",
    desc: "We do not build for quick flips or trend cycles. We engineer foundational systems designed to compound over decades.",
  },
];

export default function Founders() {
  return (
    <SiteChrome>
      {/* HERO SECTION */}
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-6">
          People Who Are buildingit
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-display leading-[1.02] text-black max-w-5xl mb-8">
          When the world needs it, <br className="hidden sm:block" />
          <span className="inline-flex flex-wrap items-center gap-3 sm:gap-4 mt-2">
            <span>we are</span>
            <img
              src="/logo.png"
              alt="buildingit"
              className="h-9 sm:h-12 md:h-14 lg:h-[4.25rem] w-auto object-contain inline-block translate-y-[6px]"
            />
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
          Building It Private Limited was founded on a simple thesis: the next era of global technology belongs to unified, super-intelligent ecosystems—not scattered apps.
        </p>
      </section>

      {/* PEOPLE WHO ARE BUILDINGIT (FOUNDER & CO-FOUNDER) */}
      <section className="border-b border-black/15 bg-white">
        <div className="border-b border-black/15 px-8 md:px-16 py-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-black">
            Leadership
          </h2>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
            Leadership
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full">
          {/* 1. FOUNDER, DIRECTOR: PAVAN DEV SUTHAR */}
          <div className="p-8 md:p-14 border-b md:border-r border-black/15 flex flex-col justify-between gap-8">
            <div className="aspect-square w-full max-w-md overflow-hidden border border-black/15 bg-gray-50">
              <img
                src="/pavan.suthar.png"
                alt="Pavan Dev Suthar"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2">
                  Founder, Director
                </p>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-black">
                  Pavan Dev Suthar
                </h3>
              </div>

              <a
                href="https://www.linkedin.com/in/pavan-dev-suthar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/25 px-4 py-2.5 text-xs font-mono uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors self-start sm:self-end"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2. DIRECTOR */}
          <div className="p-8 md:p-14 border-b border-black/15 flex flex-col justify-between gap-8 bg-gray-50/40">
            <div className="aspect-square w-full max-w-md border border-dashed border-black/20 bg-white flex flex-col items-center justify-center p-8 text-center">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
                Portrait Pending
              </span>
              <p className="text-sm text-gray-500 max-w-xs">
                Director portrait &amp; profile coming soon.
              </p>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2">
                Director
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-400">
                Director
              </h3>
            </div>
          </div>

          {/* 3. CO-FOUNDER */}
          <div className="p-8 md:p-14 border-b md:border-b-0 md:border-r border-black/15 flex flex-col justify-between gap-8 bg-gray-50/40">
            <div className="aspect-square w-full max-w-md border border-dashed border-black/20 bg-white flex flex-col items-center justify-center p-8 text-center">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
                Portrait Pending
              </span>
              <p className="text-sm text-gray-500 max-w-xs">
                Co-Founder portrait &amp; profile coming soon.
              </p>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2">
                Co-Founder
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-400">
                Co-Founder
              </h3>
            </div>
          </div>

          {/* 4. CMO */}
          <div className="p-8 md:p-14 flex flex-col justify-between gap-8 bg-gray-50/40">
            <div className="aspect-square w-full max-w-md border border-dashed border-black/20 bg-white flex flex-col items-center justify-center p-8 text-center">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
                Portrait Pending
              </span>
              <p className="text-sm text-gray-500 max-w-xs">
                CMO portrait &amp; profile coming soon.
              </p>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2">
                CMO · Chief Marketing Officer
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-400">
                Chief Marketing Officer
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDERS LETTER */}
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-black/15 bg-gray-50 text-black">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-black/10 p-8 md:p-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-4">
            Founders&apos; Letter
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-display leading-tight">
            Built from first principles, without shortcuts.
          </h2>
        </div>
        <div className="md:col-span-8 p-8 md:p-14 space-y-6 text-base md:text-lg text-gray-700 leading-relaxed">
          <p>
            We didn&apos;t start Building It Private Limited to chase trends or build another disposable app. We started it because the most important software systems—the ones that run construction sites, manage capital, protect privacy, and connect networks—deserve patient, first-principles engineering.
          </p>
          <p>
            Our approach is simple: stay small, ship fast, own the full stack, and let the products speak for themselves. Every line of code across Empty OS, Black Hole Browser, Three Pillars, Jyanipur, ZX, Grid, FirstFeedback, givemetea*, and Bitmate is built to last decades, not quarters.
          </p>
          <div className="pt-6 border-t border-black/10 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500">
              — Pavan Dev Suthar &amp; Founding Team
            </span>
            <Link
              href="/apps"
              className="text-xs font-mono uppercase tracking-widest text-black hover:underline"
            >
              Explore Apps →
            </Link>
          </div>
        </div>
      </section>

      {/* OPERATING PRINCIPLES */}
      <section className="grid grid-cols-1 md:grid-cols-3 w-full bg-white">
        {PRINCIPLES.map((item, idx) => (
          <div
            key={item.id}
            className={`p-8 md:p-12 border-b border-black/15 ${
              idx < 2 ? "md:border-r" : ""
            } flex flex-col justify-between min-h-[260px]`}
          >
            <span className="font-mono text-sm text-gray-400">{item.id}</span>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-black mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </SiteChrome>
  );
}
