import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceIcon from '@/components/ServiceIcon';
import PortfolioMockup from '@/components/PortfolioMockup';
import CtaBand from '@/components/CtaBand';
import {
  SITE_CONFIG,
  SERVICES,
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  STATS_BAR,
  LEADERSHIP_TEAM,
} from '@/lib/site-data';

export default function HomePage() {
  return (
    <>
      {/* 2. Hero Section */}
      <section className="aurora-bg relative overflow-hidden border-b border-white/10">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                {SITE_CONFIG.eyebrow}
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {SITE_CONFIG.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {SITE_CONFIG.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:from-violet-500 hover:to-teal-400"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-teal-400/50 hover:bg-white/10"
                >
                  View Portfolio
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  AI-Assisted Velocity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  Human-Verified Quality
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  Ottawa Local &amp; AI-Search SEO
                </span>
              </div>
            </div>

            {/* Dashboard-style visual */}
            <div className="lg:col-span-5">
              <div className="animate-float-slow relative rounded-2xl border border-white/15 bg-[#0b1224]/90 p-5 shadow-2xl shadow-violet-950/50 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                      Agency Delivery Console
                    </p>
                    <p className="font-display text-sm font-bold text-white">
                      Ottawa Growth Architecture
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Edge Live
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <p className="text-[11px] text-slate-400">Latest eCommerce Build</p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      smartdecor.store
                    </p>
                    <p className="mt-0.5 text-[11px] text-teal-300">58 Products · Stripe</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <p className="text-[11px] text-slate-400">Delivery Model</p>
                    <p className="mt-1 font-display text-lg font-bold text-white">AI + Human</p>
                    <p className="mt-0.5 text-[11px] text-violet-300">Faster · Lower Cost</p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">Search &amp; AI Visibility</span>
                    <span className="font-mono text-teal-300">JSON-LD + llms.txt</span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Google · Bing · Local Ottawa</span>
                      <span className="text-emerald-300">Indexed</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-violet-500 to-teal-400" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>GPTBot · ClaudeBot · PerplexityBot</span>
                      <span className="text-emerald-300">Allowed</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-500" />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-2.5 text-xs">
                  <span className="text-slate-200">GA4 + GTM + Merchant Feeds</span>
                  <span className="font-semibold text-teal-300">Conversion Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section id="services" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
                How can we help you?
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                One stop solution for your company success
              </h2>
              <p className="mt-4 text-base text-slate-400">
                Every service combines data-driven marketing strategy with AI-assisted execution
                and senior human verification.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 60}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1224]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-teal-500/20 text-teal-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-violet-300">{service.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 transition-colors hover:text-teal-200"
            >
              Explore full service capabilities &amp; FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Portfolio Section */}
      <section id="portfolio" className="border-y border-white/10 bg-[#080e1e] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                  Service meets satisfaction
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Built for real business results
                </h2>
                <p className="mt-3 text-base text-slate-400">
                  From custom 58-product eCommerce platforms to local Ottawa storefronts, our work
                  pairs fast edge engineering with measurable marketing.
                </p>
              </div>
              <Link
                href="/portfolio/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-teal-200"
              >
                All projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1224] p-5 transition-all duration-300 hover:border-teal-400/35 sm:p-6">
                  <PortfolioMockup project={project} />

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                        {project.category}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-white">
                        {project.name}
                      </h3>
                    </div>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-teal-400/50 hover:text-teal-300"
                      >
                        Visit
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-teal-200">
                    {project.results}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 pt-1">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process Strip & Stats Bar */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
                How We Ship Faster
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Our 6-Step Delivery Process
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.step} delayMs={idx * 50}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-[#0b1224]/70 p-5">
                  <span className="font-mono text-xs font-bold text-violet-400">{step.step}</span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={150}>
            <div className="mt-12 grid gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-950/40 via-[#0b1224] to-teal-950/40 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
              {STATS_BAR.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Leadership Section */}
      <section id="leadership" className="border-t border-white/10 bg-[#080e1e] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Meet Our Leadership
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Experienced operators, marketers, data engineers, designers, and developers
                guiding every Ottawa client engagement.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((member, idx) => (
              <Reveal key={member.name} delayMs={idx * 60}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1224] p-6 transition-colors hover:border-violet-400/35">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${member.accent} font-display text-lg font-bold text-white shadow-lg`}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
                      <p className="text-xs font-semibold text-teal-300">{member.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{member.focus}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Band */}
      <CtaBand />
    </>
  );
}
