import { useState } from "react";
import { SiteChrome } from "@/components/SiteChrome";
import { ArrowUpRight } from "lucide-react";

interface EcosystemApp {
  id: string;
  name: string;
  layer: string;
  status: string;
  logo: string;
  invertOnDark?: boolean;
  summary: string;
  emptyRole: string;
  url?: string;
}

const DECK_APPS: EcosystemApp[] = [
  {
    id: "empty",
    name: "Empty OS",
    layer: "Core Layer · Cloud Operating System",
    status: "Under Development",
    logo: "/empty_black.png",
    summary:
      "The foundational cloud operating system and cryptographic identity kernel that unifies every buildingit application.",
    emptyRole: "Root Identity (Empty Account), Permissions & Process Orchestration",
  },
  {
    id: "Ethan",
    name: "Black Hole Browser",
    layer: "Runtime Layer · Zero-Telemetry Web",
    status: "Under Development",
    logo: "/Ethan_black.png",
    summary:
      "Memory-isolated workspace browser engineered for untraceable execution and ephemeral session lifecycles.",
    emptyRole: "Volatile-Memory Sandboxing & Private Web Execution",
  },
  {
    id: "threepillars",
    name: "Three Pillars",
    layer: "Enterprise Layer · B2B SaaS & Capital",
    status: "Active",
    logo: "/threepillars_black.png",
    summary:
      "All-in-one enterprise operations suite and strategic capital architecture for modern organizations.",
    emptyRole: "Authenticated via Empty ID · Multi-Tenant Workspace Sync",
    url: "https://usethreepillars.com",
  },
  {
    id: "jyanipur",
    name: "Jyanipur",
    layer: "Domain Layer · Construction & Media",
    status: "Active",
    logo: "/logojyanipur.png",
    invertOnDark: true,
    summary:
      "Specialized platform modernizing physical construction site management, blueprints, and media distribution.",
    emptyRole: "Field-to-Cloud Sync · Role-Based Site Governance",
    url: "https://jyanipur.com",
  },
  {
    id: "givemetea",
    name: "givemetea*",
    layer: "Consumer Layer · Digital Experience",
    status: "Active",
    logo: "/givemetea.svg",
    invertOnDark: true,
    summary:
      "A curated consumer digital platform and experience engineered under the buildingit ecosystem.",
    emptyRole: "Seamless Empty Account Sign-In & Preferences",
    url: "https://givemetea.in",
  },
  {
    id: "bitmate",
    name: "Bitmate",
    layer: "Utility Layer · Developer & Digital Tools",
    status: "Active",
    logo: "/bitmate_black.png",
    summary:
      "Next-generation developer and digital utility platform engineered for speed and precision.",
    emptyRole: "Unified Empty ID & Developer Workspace Sync",
    url: "https://bitmate.in",
  },
  {
    id: "zx",
    name: "ZX",
    layer: "Network Layer · Social & Protocols",
    status: "Under Development",
    logo: "/zx_black.png",
    summary:
      "Next-generation social network and ultra-low-latency interaction protocol built on lean memory frameworks.",
    emptyRole: "Cryptographic Graph & Real-Time Messaging",
  },
  {
    id: "grid",
    name: "Grid",
    layer: "Commerce Layer · Distributed Mesh",
    status: "Under Development",
    logo: "/grid_black.png",
    summary:
      "High-frequency digital marketplace and distributed node infrastructure for fault-tolerant exchange.",
    emptyRole: "Mesh Node Routing & Settlement Ledger",
  },
  {
    id: "firstfeedback",
    name: "FirstFeedback",
    layer: "Intelligence Layer · Sentiment & Signals",
    status: "Under Development",
    logo: "/firstfeedback_black.png",
    summary:
      "Real-time customer intelligence and automated sentiment routing across every product surface.",
    emptyRole: "Cross-App Telemetry & Super-Intelligence Feedback Loop",
  },
];

export default function Ecosystem() {
  const [selectedId, setSelectedId] = useState<string>(DECK_APPS[0].id);
  const activeApp = DECK_APPS.find((a) => a.id === selectedId) || DECK_APPS[0];

  return (
    <SiteChrome>
      {/* HERO */}
      <section className="border-b border-black/15 blueprint-bg-light p-8 md:p-16 lg:p-24 bg-white">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-6">
          Architecture · Empty Cloud Operating System
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-display leading-[0.95] text-black max-w-5xl mb-8">
          One Cloud OS. <br className="hidden sm:block" /> Eight Connected Worlds.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl leading-relaxed">
          Every buildingit application runs as a modular node inside the Empty Cloud Operating System—sharing a single cryptographic identity, zero-telemetry runtime, and super-intelligence layer.
        </p>
      </section>

      {/* INTERACTIVE ECOSYSTEM DECK */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-black/15 bg-white">
        {/* Left: App Deck Selector */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black/15 divide-y divide-black/15">
          {DECK_APPS.map((app, idx) => {
            const isSelected = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setSelectedId(app.id)}
                className={`w-full text-left px-6 md:px-8 py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-gray-400">
                    0{idx + 1}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center p-1.5 ${
                      isSelected
                        ? "border-white/20 bg-white"
                        : "border-black/10 bg-gray-50"
                    }`}
                  >
                    <img
                      src={app.logo}
                      alt={app.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-base">{app.name}</p>
                    <p
                      className={`text-xs ${
                        isSelected ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {app.layer}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 border ${
                    isSelected
                      ? "border-white/25 text-white"
                      : "border-black/15 text-gray-500"
                  }`}
                >
                  {app.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active App Empty OS Inspector */}
        <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-between bg-gray-50/50 min-h-[460px]">
          <div>
            <div className="flex items-center justify-between mb-10">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">
                Empty OS Node Inspector
              </span>
              <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 border border-black/15 bg-white text-black">
                {activeApp.status}
              </span>
            </div>

            <div className="w-32 h-32 rounded-3xl border border-black/15 bg-white p-5 mb-8 flex items-center justify-center shadow-sm">
              <img
                src={activeApp.logo}
                alt={activeApp.name}
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-2">
              {activeApp.layer}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-black mb-4">
              {activeApp.name}
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mb-8">
              {activeApp.summary}
            </p>
          </div>

          <div className="pt-8 border-t border-black/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-1">
                Role in Empty Cloud OS
              </p>
              <p className="text-sm font-medium text-black">
                {activeApp.emptyRole}
              </p>
            </div>
            {activeApp.url && (
              <a
                href={activeApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-xs font-mono uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                <span>Open App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* HOW EVERYTHING WORKS IN EMPTY CLOUD OS */}
      <section className="grid grid-cols-1 md:grid-cols-3 bg-white">
        <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/15">
          <span className="text-xs font-mono text-gray-400 block mb-4">01</span>
          <h3 className="text-2xl font-bold text-black mb-3">
            Empty Identity Core
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            One cryptographic Empty Account authenticates you across Three Pillars, Jyanipur, givemetea*, ZX, Grid, and FirstFeedback without fragmented logins.
          </p>
        </div>
        <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/15">
          <span className="text-xs font-mono text-gray-400 block mb-4">02</span>
          <h3 className="text-2xl font-bold text-black mb-3">
            Isolated Mesh Runtime
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Black Hole Browser and Empty OS runtimes isolate sensitive sessions in volatile memory while Grid orchestrates distributed workloads.
          </p>
        </div>
        <div className="p-8 md:p-12">
          <span className="text-xs font-mono text-gray-400 block mb-4">03</span>
          <h3 className="text-2xl font-bold text-black mb-3">
            Super-Intelligence Layer
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Signals from FirstFeedback, Jyanipur, and Three Pillars feed into a unified intelligence layer—automating decisions across every business domain.
          </p>
        </div>
      </section>
    </SiteChrome>
  );
}
