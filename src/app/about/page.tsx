import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Cpu, ShieldCheck, MapPin } from 'lucide-react';
import CtaBand from '@/components/CtaBand';
import { LEADERSHIP_TEAM, PROCESS_STEPS, SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About Go Digitally | Ottawa Digital Agency',
  description:
    'Learn how Go Digitally helps Ottawa small businesses grow with AI-assisted web development, human-verified quality, and data-driven marketing.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <>
      <section className="aurora-bg border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
            About Go Digitally
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Your Digital Marketing Partner in Ottawa
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We help Ottawa small and growing businesses turn digital goals into measurable revenue.
            By pairing AI-assisted engineering with senior human verification, we ship faster and
            more affordably without compromising craft, security, or search performance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-6">
              <Cpu className="h-7 w-7 text-violet-400" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                AI-Assisted Delivery
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Modern AI tooling accelerates scaffolding, testing, and content structuring—cutting
                weeks off traditional agency timelines and lowering build costs.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-6">
              <ShieldCheck className="h-7 w-7 text-teal-400" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Human-Verified Quality
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every architecture decision, UI interaction, accessibility check, and analytics tag
                is reviewed and tested by our senior leadership team before launch.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-6">
              <MapPin className="h-7 w-7 text-indigo-400" aria-hidden="true" />
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                Ottawa-Focused Growth
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Serving {SITE_CONFIG.serviceArea.join(', ')} with local SEO, AI-search schema, and
                edge-hosted performance built for Canadian customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#080e1e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white">Our 6-Step Process</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-white/10 bg-[#0b1224] p-5">
                <span className="font-mono text-xs font-bold text-teal-300">{s.step}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white">Meet Our Leadership</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-2xl border border-white/10 bg-[#0b1224] p-6"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${member.accent} font-display text-base font-bold text-white`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-xs font-semibold text-teal-300">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-300">{member.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
