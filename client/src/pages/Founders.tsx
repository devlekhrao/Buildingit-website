import { SiteChrome } from "@/components/SiteChrome";
import { Link } from "wouter";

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
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-6">
          Leadership &amp; Architecture
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-display leading-[0.95] text-black max-w-5xl mb-8">
          Built by engineers who refuse fragmented systems.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
          buildingit Private Limited was founded on a simple thesis: the next era of global technology belongs to unified, super-intelligent operating systems—not scattered apps.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-black/15 bg-gray-50 text-black">
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-black/10 p-8 md:p-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 mb-4">
            Founders&apos; Thesis
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-display leading-tight">
            If the world needs it, we are building it.
          </h2>
        </div>
        <div className="md:col-span-8 p-8 md:p-14 space-y-6 text-base md:text-lg text-gray-700 leading-relaxed">
          <p>
            Modern software is broken into thousands of incompatible silos. Businesses juggle dozens of disconnected SaaS tools; users surrender their privacy across fragmented browsers and networks; physical industries like construction still run on decades-old workflows.
          </p>
          <p>
            We started buildingit to architect the connective tissue—and ultimately a super-intelligence application that operates across every business domain. From Empty OS and Black Hole Browser to Three Pillars, Jyanipur, ZX, Grid, and FirstFeedback, each venture solves a critical layer of the stack.
          </p>
          <div className="pt-6 border-t border-black/10 flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500">
              — The Founders, buildingit Private Limited
            </span>
            <Link
              href="/apps"
              className="text-xs font-mono uppercase tracking-widest text-black hover:underline"
            >
              Explore 07 Apps →
            </Link>
          </div>
        </div>
      </section>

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
