import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import PortfolioMockup from '@/components/PortfolioMockup';
import CtaBand from '@/components/CtaBand';
import { PORTFOLIO_PROJECTS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Portfolio | Custom eCommerce & Web Projects',
  description:
    'Explore Go Digitally projects including smartdecor.store (58-product custom eCommerce with Stripe, Google/Meta/Pinterest feeds & AI-search SEO) and janal.ca.',
  alternates: { canonical: '/portfolio/' },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="aurora-bg border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Service Meets Satisfaction
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Websites &amp; eCommerce platforms built to perform
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Real production builds powered by Next.js, Cloudflare Workers, Stripe, GA4/GTM, and
            structured local + AI-search optimization.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {PORTFOLIO_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#0b1224] p-6"
              >
                <PortfolioMockup project={project} />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                      {project.category}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">
                      {project.name}
                    </h2>
                  </div>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:border-teal-400/50 hover:text-teal-300"
                    >
                      Visit Site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/contact/"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/20"
                    >
                      Claim Slot
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                {project.metrics && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
                      >
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          {m.label}
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-white">{m.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-teal-200">
                  {project.results}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
