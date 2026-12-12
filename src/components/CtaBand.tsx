import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-data';

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-950/80 via-[#0b1224] to-teal-950/60 p-8 shadow-2xl sm:p-12 lg:p-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
                Ready to Grow in Ottawa?
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Would you like to start a project with us?
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Get faster AI-assisted delivery, human-verified quality, and measurable local +
                AI-search visibility for your business.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-teal-400/50 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                {SITE_CONFIG.phone}
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:from-violet-500 hover:to-teal-400"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
