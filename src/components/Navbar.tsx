'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/contact/', label: 'Contact' },
];

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return normalized === href;
}

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060b18]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-white focus-visible:rounded-lg"
            aria-label="Go Digitally Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-teal-400 shadow-lg shadow-violet-600/25 transition-transform duration-300 group-hover:scale-105">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12C4 7.58172 7.58172 4 12 4C15.3137 4 18.1569 6.01472 19.3726 8.88235"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M20 12C20 16.4183 16.4183 20 12 20C8.68629 20 5.84315 17.9853 4.62742 15.1176"
                  stroke="#CCFBF1"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="2.75" fill="white" />
              </svg>
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              godigitally<span className="text-teal-400">.ca</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-teal-300 lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-500/35"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="border-t border-white/10 bg-[#0b1224] px-4 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? 'bg-violet-600/20 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200"
                >
                  <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  Call {SITE_CONFIG.phone}
                </a>
                <Link
                  href="/contact/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Request Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Sticky mobile CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#060b18]/95 px-3 py-2.5 backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white"
          >
            <Phone className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
            {SITE_CONFIG.phone}
          </a>
          <Link
            href="/contact/"
            className="flex flex-[1.3] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-600/25"
          >
            Request Quote
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
