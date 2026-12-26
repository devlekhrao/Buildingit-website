import { useState } from "react";
import { Link } from "wouter";
import { SiteChrome } from "@/components/SiteChrome";

interface Venture {
  id: string;
  logoKey: string;
  name: string;
  appName: string;
  desc: string;
  metric: string;
  url?: string;
}

const VENTURES: Venture[] = [
  {
    id: "01",
    logoKey: "empty",
    name: "Cloud Systems",
    appName: "Empty OS",
    desc: "Cloud-based operating system and unified cryptographic account layer.",
    metric: "OS CORE",
  },
  {
    id: "02",
    logoKey: "Ethan",
    name: "Web Infrastructure",
    appName: "Black Hole",
    desc: "Isolated, zero-telemetry workspace browser built for untraceable execution.",
    metric: "BROWSER",
  },
  {
    id: "03",
    logoKey: "threepillars",
    name: "Enterprise SaaS",
    appName: "Three Pillars",
    desc: "All-in-one software ecosystem and capital architecture for business operations.",
    metric: "ACTIVE",
    url: "https://usethreepillars.com",
  },
  {
    id: "04",
    logoKey: "jyanipur",
    name: "Construction Tech",
    appName: "Jyanipur",
    desc: "Specialized platform modernizing physical site management and media infrastructure.",
    metric: "ACTIVE",
    url: "https://jyanipur.com",
  },
  {
    id: "05",
    logoKey: "zx",
    name: "Digital Networks",
    appName: "ZX",
    desc: "Next-generation social media and ultra-low-latency interaction protocol.",
    metric: "UNDER DEVELOPMENT",
  },
  {
    id: "06",
    logoKey: "grid",
    name: "Digital Commerce",
    appName: "Grid",
    desc: "High-frequency digital marketplace and distributed mesh exchange ecosystem.",
    metric: "UNDER DEVELOPMENT",
  },
  {
    id: "07",
    logoKey: "firstfeedback",
    name: "Customer Intelligence",
    appName: "FirstFeedback",
    desc: "Real-time user feedback ingestion and automated sentiment routing infrastructure.",
    metric: "UNDER DEVELOPMENT",
  },
  {
    id: "08",
    logoKey: "givemetea",
    name: "Consumer Platform",
    appName: "givemetea*",
    desc: "A curated digital platform and consumer experience engineered under the buildingit ecosystem.",
    metric: "ACTIVE",
    url: "https://givemetea.in",
  },
  {
    id: "09",
    logoKey: "bitmate",
    name: "Developer & Digital Tools",
    appName: "Bitmate",
    desc: "Next-generation developer & digital utility platform engineered for speed and precision.",
    metric: "ACTIVE",
    url: "https://bitmate.in",
  },
];

export default function Home() {
  const [hoveredVenture, setHoveredVenture] = useState<string | null>(null);

  return (
    <SiteChrome>
      {/* SCROLLABLE HERO SECTION */}
      <section className="border-b border-black/15 w-full relative blueprint-bg-light">
        <div className="px-6 py-16 sm:p-12 md:p-16 lg:p-24 flex flex-col justify-center min-h-[60vh] md:min-h-[82vh]">
          <p className="text-gray-500 font-mono text-xs md:text-sm tracking-[0.2em] uppercase mb-5 md:mb-6">
            Building It Private Limited — Exploring New Opportunities
          </p>
          <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-bold tracking-display leading-[0.95] md:leading-[0.92] text-black max-w-6xl mb-6 md:mb-8">
            Building super-intelligence for every business domain.
          </h1>
          <p className="text-base md:text-xl text-gray-600 max-w-3xl leading-relaxed mb-12">
            We are a technology holding company continuously exploring new opportunities across industries. Our vision is to create a unified super-intelligence application layer that powers operating systems, enterprise SaaS, construction, commerce, and digital networks.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#ecosystem"
              className="bg-black text-white px-7 py-3.5 text-xs font-mono uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors"
            >
              Explore Ecosystem ↓
            </a>
            <Link
              href="/apps"
              className="border border-black/25 text-black px-7 py-3.5 text-xs font-mono uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors"
            >
              Open Apps Grid →
            </Link>
          </div>
        </div>
      </section>

      {/* THE ECOSYSTEM (WHITE-THEME WITH BIG LOGO REVEALS) */}
      <section id="ecosystem" className="flex flex-col w-full bg-white">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-black/15">
          <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-black/15 p-6 md:p-8 flex items-center">
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-black">
              The Ecosystem
            </h2>
          </div>
          <div className="md:col-span-9 p-6 md:p-8 flex items-center justify-between">
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">
              07 Operating Subsidiaries &amp; Domain Applications
            </p>
            <Link
              href="/apps"
              className="text-[11px] font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
            >
              Apps Grid View →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
          {VENTURES.map((venture, index) => {
            const isHovered = hoveredVenture === venture.id;
            const isRightCol = (index + 1) % 3 === 0;

            return (
              <div
                key={venture.id}
                onMouseEnter={() => setHoveredVenture(venture.id)}
                onMouseLeave={() => setHoveredVenture(null)}
                onClick={() => {
                  if (venture.url) {
                    window.open(venture.url, "_blank", "noopener,noreferrer");
                  } else {
                    setHoveredVenture(isHovered ? null : venture.id);
                  }
                }}
                className={`relative p-8 md:p-12 border-b border-black/15 ${
                  !isRightCol ? "lg:border-r" : ""
                } ${
                  index % 2 === 0 ? "md:border-r lg:border-r-0" : ""
                } cursor-pointer transition-colors duration-500 flex flex-col justify-between min-h-[400px] group overflow-hidden bg-white`}
              >
                {/* Black Curtain Reveal on Hover */}
                <div
                  className={`absolute inset-0 bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-bottom ${
                    isHovered ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                {/* Top Row: ID + BIG Logo + Metric */}
                <div className="relative z-10 flex justify-between items-start mb-10">
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono text-sm transition-colors duration-300 ${
                        isHovered ? "text-gray-400" : "text-gray-400"
                      }`}
                    >
                      {venture.id}
                    </span>
                    <div className="relative aspect-square w-full max-w-[512px] flex items-center justify-center">
                      <div
                        className={`relative w-full h-full flex items-center justify-center ${
                          venture.logoKey === "jyanipur" || venture.logoKey === "givemetea"
                            ? `w-[78%] h-[78%] rounded-[44px] border p-6 transition-colors duration-300 ${
                                isHovered ? "border-white/20" : "border-black/15"
                              }`
                            : ""
                        }`}
                      >
                        <img
                          src={
                            venture.logoKey === "jyanipur"
                              ? "/logojyanipur.png"
                              : venture.logoKey === "givemetea"
                              ? "/givemetea.svg"
                              : `/${venture.logoKey}_black.png`
                          }
                          alt={`${venture.appName} logo`}
                          className={`w-full h-full object-contain transition-all duration-500 ${
                            isHovered ? "opacity-0 scale-95" : "opacity-100 scale-100"
                          }`}
                        />
                        <img
                          src={
                            venture.logoKey === "jyanipur"
                              ? "/logojyanipur.png"
                              : venture.logoKey === "givemetea"
                              ? "/givemetea.svg"
                              : `/${venture.logoKey}_white.png`
                          }
                          alt={`${venture.appName} logo`}
                          className={`w-full h-full object-contain absolute inset-0 m-auto transition-all duration-500 ${
                            venture.logoKey === "jyanipur" || venture.logoKey === "givemetea"
                              ? "invert p-6 "
                              : ""
                          }${
                            isHovered ? "opacity-100 scale-105" : "opacity-0 scale-95"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono tracking-widest uppercase transition-colors duration-300 ${
                      isHovered ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {venture.metric}
                  </span>
                </div>

                {/* Bottom Row */}
                <div className="relative z-10">
                  <span
                    className={`block text-[10px] font-mono tracking-widest uppercase mb-3 transition-all duration-300 ${
                      isHovered
                        ? "text-gray-400 opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 absolute"
                    }`}
                  >
                    Live Subsidiary
                  </span>

                  <h3
                    className={`text-4xl font-bold tracking-display mb-4 transition-colors duration-300 ${
                      isHovered ? "text-white" : "text-black"
                    }`}
                  >
                    {isHovered ? venture.appName : venture.name}
                  </h3>

                  <p
                    className={`text-base font-normal transition-colors duration-300 ${
                      isHovered ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {venture.desc}
                  </p>
                </div>

                <div
                  className={`absolute bottom-12 right-12 z-10 transition-all duration-300 ${
                    isHovered
                      ? "opacity-100 translate-x-0 text-white"
                      : "opacity-0 -translate-x-4 text-black"
                  }`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* VISION & MANIFESTO */}
      <section
        id="manifesto"
        className="grid grid-cols-1 md:grid-cols-12 border-b border-black/15 w-full bg-gray-50 text-black"
      >
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-black/10 p-8 md:p-16 lg:p-24 flex flex-col justify-start">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-4">
            Our Vision
          </p>
          <h2 className="text-5xl md:text-6xl font-bold tracking-display leading-[1.05] sticky top-32">
            One super-intelligence across every business domain.
          </h2>
        </div>

        <div className="md:col-span-7 p-8 md:p-16 lg:p-24 flex flex-col justify-center text-lg md:text-xl font-normal text-gray-700 space-y-8 leading-relaxed">
          <p>
            Our vision is to build the super-intelligence application for every business domain and provide the best unified ecosystem—where operating systems, enterprise software, construction, commerce, and digital networks work together seamlessly.
          </p>
          <p>
            At Building It Private Limited, we are continuously exploring new opportunities across industries to deliver practical, high-impact tools that elevate how teams and individuals work.
          </p>
          <p>
            From Empty OS and Black Hole Browser to Three Pillars, Jyanipur, ZX, Grid, FirstFeedback, givemetea*, and Bitmate—every application is built to strengthen one connected ecosystem.
          </p>
          <div className="pt-8 mt-8 border-t border-black/10">
            <p className="font-semibold tracking-tight text-black">
              If the world needs it, we are building it.
            </p>
            <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mt-2">
              — Building It Private Limited
            </p>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
