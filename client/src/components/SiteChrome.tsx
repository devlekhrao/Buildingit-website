import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

interface SiteChromeProps {
  children: ReactNode;
}

const isLocalhost =
  typeof window !== "undefined" &&
  (window.location.hostname.includes("localhost") ||
    window.location.hostname.includes("127.0.0.1"));

const NAV_LINKS = [
  { label: "Home", href: "/", external: false },
  { label: "Apps", href: "/apps", external: false },
  { label: "Ecosystem", href: "/ecosystem", external: false },
  { label: "Founders", href: "/founders", external: false },
];

export function SiteChrome({ children }: SiteChromeProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = (path: string) =>
    `transition-colors ${
      location === path
        ? "text-black font-semibold"
        : "text-gray-500 hover:text-black"
    }`;

  return (
    <>
      <style>{`
        :root {
          --font-sans: "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          --font-mono: var(--font-sans);
        }

        html {
          scroll-behavior: smooth;
          scrollbar-gutter: stable;
        }

        body {
          background: #ffffff;
          color: #0a0a0a;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }

        .font-sans {
          font-family: var(--font-sans) !important;
        }
        .font-mono {
          font-family: var(--font-mono) !important;
        }

        .tracking-display {
          letter-spacing: -0.04em;
        }

        .blueprint-bg-light {
          background-image: 
            linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #fff; border-left: 1px solid rgba(0,0,0,0.08); }
        ::-webkit-scrollbar-thumb { background: #ccc; }
        ::-webkit-scrollbar-thumb:hover { background: #999; }
      `}</style>

      <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">
        {/* NAVBAR */}
        <header className="grid grid-cols-1 md:grid-cols-12 border-b border-black/15 w-full sticky top-0 bg-white/95 backdrop-blur-md z-50 min-h-16 md:h-20">
          <div className="md:col-span-3 md:border-r border-black/15 px-5 md:px-8 h-16 md:h-full flex items-center justify-between md:justify-start">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
              <img
                src="/logo.png"
                alt="buildingit"
                className="h-7 md:h-9 w-auto object-contain object-left block cursor-pointer"
              />
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 -mr-2 text-black hover:bg-black/5 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-[60] bg-white flex flex-col justify-between p-6 h-screen w-screen">
              <div className="flex items-center justify-between h-12 border-b border-black/15 pb-4">
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  <img
                    src="/logo.png"
                    alt="buildingit"
                    className="h-7 object-contain cursor-pointer"
                  />
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-black hover:bg-black/5 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-6 my-auto">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-3xl font-bold tracking-tight transition-colors ${
                      location === item.href
                        ? "text-black"
                        : "text-gray-400 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="pt-6 border-t border-black/15">
                <Link
                  href="/investor"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-4 bg-black text-white text-sm font-medium tracking-wide"
                >
                  Investor Portal →
                </Link>
              </div>
            </div>
          )}

          <nav className="hidden md:flex md:col-span-6 border-r border-black/15 px-8 h-full items-center justify-center gap-8 text-sm md:text-base font-sans font-medium tracking-wide">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={navLinkClass(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex md:col-span-3 px-6 md:px-8 h-full items-center justify-end">
            <Link
              href="/investor"
              className={`text-sm font-sans font-medium tracking-wide px-5 py-2.5 border transition-colors ${
                location === "/investor"
                  ? "bg-black text-white border-black"
                  : "border-black/25 text-black hover:bg-black hover:text-white"
              }`}
            >
              Investor Portal
            </Link>
          </div>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>

        {/* DISTINCT MULTI-COLUMN FOOTER */}
        <footer className="w-full bg-black text-white border-t border-black/15">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/15">
            <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/15 p-8 md:p-12 flex flex-col justify-between gap-6">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/logo.png"
                  alt="buildingit"
                  className="h-8 w-auto object-contain object-left invert block cursor-pointer"
                />
              </Link>
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                Building It Private Limited is a technology holding company building a unified super-intelligence application across every business domain.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 p-8 md:p-12 gap-8 text-xs">
              <div className="space-y-3">
                <p className="font-mono uppercase tracking-[0.2em] text-gray-500 text-[10px]">
                  Company
                </p>
                <ul className="space-y-2.5 text-gray-300">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><Link href="/founders" className="hover:text-white transition-colors">Founders</Link></li>
                  <li><Link href="/investor" className="hover:text-white transition-colors">Investor Portal</Link></li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="font-mono uppercase tracking-[0.2em] text-gray-500 text-[10px]">
                  Ecosystem
                </p>
                <ul className="space-y-2.5 text-gray-300">
                  <li><Link href="/apps" className="hover:text-white transition-colors">All 07 Apps</Link></li>
                  <li><Link href="/apps" className="hover:text-white transition-colors">Empty OS</Link></li>
                  <li><Link href="/apps" className="hover:text-white transition-colors">Black Hole Browser</Link></li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="font-mono uppercase tracking-[0.2em] text-gray-500 text-[10px]">
                  Legal
                </p>
                <ul className="space-y-2.5 text-gray-300">
                  <li><a href="https://policies.buildingit.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">All Policies</a></li>
                  <li><a href="https://policies.buildingit.in/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="https://policies.buildingit.in/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="https://policies.buildingit.in/billing" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Subscriptions &amp; Tax</a></li>
                  <li><a href="https://policies.buildingit.in/safety" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Data &amp; Safety</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="px-8 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-widest uppercase text-gray-500">
            <span>© {new Date().getFullYear()} Building It Private Limited. All rights reserved.</span>
            <span>Super-Intelligence Across Every Business Domain.</span>
          </div>
        </footer>
      </div>
    </>
  );
}
