import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteChrome } from "@/components/SiteChrome";

interface Product {
  id: string;
  name: string;
  sector: string;
  description: string;
  status: string;
  url?: string;
}

const PRODUCTS: Product[] = [
  {
    id: "jyanipur",
    name: "Jyanipur",
    sector: "Construction & Media Infrastructure",
    description:
      "Specialized platform modernizing physical site management, decentralized publishing, and syndication engines.",
    status: "Active",
    url: "https://jyanipur.com",
  },
  {
    id: "threepillars",
    name: "Three Pillars",
    sector: "Enterprise SaaS & Capital",
    description:
      "All-in-one software ecosystem and strategic equity architecture designed to power business operations.",
    status: "Active",
    url: "https://usethreepillars.com",
  },
  {
    id: "givemetea",
    name: "givemetea*",
    sector: "Consumer & Digital Experience",
    description:
      "A curated digital platform and consumer experience engineered under the buildingit ecosystem.",
    status: "Active",
    url: "https://givemetea.in",
  },
  {
    id: "bitmate",
    name: "Bitmate",
    sector: "Developer & Digital Tools",
    description:
      "Next-generation developer and digital utility platform engineered for speed and precision.",
    status: "Active",
    url: "https://bitmate.in",
  },
  {
    id: "grid",
    name: "Grid",
    sector: "Digital Commerce & Mesh",
    description:
      "High-frequency digital marketplace and distributed node infrastructure enabling fault-tolerant orchestration.",
    status: "Under Development",
  },
  {
    id: "firstfeedback",
    name: "FirstFeedback",
    sector: "Customer Intelligence",
    description:
      "Real-time user feedback ingestion and automated sentiment routing infrastructure for high-scale products.",
    status: "Under Development",
  },
  {
    id: "zx",
    name: "ZX",
    sector: "Digital Networks & Protocols",
    description:
      "Next-generation social media and ultra-low-latency transaction pipelines built on lean memory frameworks.",
    status: "Under Development",
  },
  {
    id: "Ethan",
    name: "Black Hole Browser",
    sector: "Privacy-Centric Web Runtime",
    description:
      "Zero-telemetry, memory-isolated web engine built for untraceable browsing and ephemeral data lifecycles.",
    status: "Under Development",
  },
  {
    id: "empty",
    name: "Empty OS",
    sector: "Operating Systems & Identity",
    description:
      "An ultra-minimalist, cloud-native computing environment and unified cryptographic account layer.",
    status: "Under Development",
  },
];

export default function Products() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <SiteChrome>
      {/* TITLE SECTION */}
      <section className="border-b border-black/15 blueprint-bg-light px-6 md:px-12 py-16 md:py-24 bg-white">
        <p className="text-xs uppercase font-mono tracking-[0.2em] text-gray-500 mb-4">
          Apps Grid View / 07 Ventures
        </p>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-display text-black max-w-4xl mb-6 leading-[0.95]">
          buildingit Apps
        </h1>
        <p className="text-base sm:text-lg text-gray-600 font-normal max-w-2xl leading-relaxed">
          Domain-specific applications unified under our super-intelligence architecture.
        </p>
      </section>

      {/* APPS GRID VIEW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full bg-white">
        {PRODUCTS.map((product, index) => {
          const isHovered = hoveredId === product.id;
          const isRightCol = (index + 1) % 3 === 0;
          return (
            <div
              key={product.id}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                if (product.url) {
                  window.open(product.url, "_blank", "noopener,noreferrer");
                } else {
                  setHoveredId(isHovered ? null : product.id);
                }
              }}
              className={`group relative border-b border-black/15 ${
                !isRightCol ? "lg:border-r" : ""
              } ${
                index % 2 === 0 ? "sm:border-r lg:border-r-0" : ""
              } p-8 sm:p-10 transition-colors duration-500 flex flex-col justify-between overflow-hidden cursor-pointer min-h-[380px] bg-white`}
            >
              {/* Black Reveal Curtain */}
              <div
                className={`absolute inset-0 bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-bottom ${
                  isHovered ? "scale-y-100" : "scale-y-0"
                }`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  {/* GIANT 512x512 SYMMETRICAL MONOCHROME LOGO */}
                  <div className="aspect-square w-full max-w-[512px] relative flex items-center justify-center overflow-hidden">
                    <div
                      className={`relative flex items-center justify-center ${
                        product.id === "jyanipur" || product.id === "givemetea"
                          ? `w-[78%] h-[78%] rounded-[44px] border p-6 transition-colors duration-300 ${
                              isHovered ? "border-white/20" : "border-black/15"
                            }`
                          : "w-full h-full"
                      }`}
                    >
                      <img
                        src={
                          product.id === "jyanipur"
                            ? "/logojyanipur.png"
                            : product.id === "givemetea"
                            ? "/givemetea.svg"
                            : `/${product.id}_black.png`
                        }
                        alt={product.name}
                        className={`w-full h-full object-contain transition-all duration-500 ${
                          isHovered ? "opacity-0 scale-95" : "opacity-100 scale-100"
                        }`}
                      />
                      <img
                        src={
                          product.id === "jyanipur"
                            ? "/logojyanipur.png"
                            : product.id === "givemetea"
                            ? "/givemetea.svg"
                            : `/${product.id}_white.png`
                        }
                        alt={product.name}
                        className={`w-full h-full object-contain absolute inset-0 m-auto transition-all duration-500 ${
                          product.id === "jyanipur" || product.id === "givemetea"
                            ? "invert p-6 "
                            : ""
                        }${
                          isHovered ? "opacity-100 scale-105" : "opacity-0 scale-95"
                        }`}
                      />
                    </div>
                  </div>

                  {/* STATUS & ARROW */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 border transition-colors duration-300 ${
                        isHovered
                          ? "border-white/20 text-white bg-white/10"
                          : "border-black/15 text-gray-600 bg-gray-50"
                      }`}
                    >
                      {product.status}
                    </span>
                    <div
                      className={`w-8 h-8 border flex items-center justify-center transition-colors duration-300 ${
                        isHovered
                          ? "border-white text-white"
                          : "border-black/15 text-gray-500"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* PRODUCT INFO */}
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] block mb-2 text-gray-500">
                  {product.sector}
                </span>
                <h2
                  className={`text-3xl font-bold tracking-tight mb-3 transition-colors duration-300 ${
                    isHovered ? "text-white" : "text-black"
                  }`}
                >
                  {product.name}
                </h2>
                <p
                  className={`text-sm leading-relaxed transition-colors duration-300 ${
                    isHovered ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {product.description}
                </p>
              </div>

              <div
                className={`relative z-10 pt-6 mt-6 border-t flex items-center justify-between text-[11px] font-mono uppercase tracking-widest transition-colors duration-300 ${
                  isHovered
                    ? "border-white/15 text-gray-400"
                    : "border-black/10 text-gray-500"
                }`}
              >
                <span>Subsidiary Entity</span>
                <span>
                  {product.url
                    ? product.url.replace("https://", "")
                    : "Under Development"}
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </SiteChrome>
  );
}
