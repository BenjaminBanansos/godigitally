import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ServiceIcon from '@/components/ServiceIcon';
import CtaBand from '@/components/CtaBand';
import { SERVICES, SERVICES_FAQS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Services | Web Design, AI-Assisted Dev, SEO & eCommerce',
  description:
    'Full-service digital agency in Ottawa: Design, AI-assisted Next.js Development, Local & AI-Search Marketing, Social Media feeds, eCommerce, and 24x7 Support.',
  alternates: { canonical: '/services/' },
};

const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: SERVICES_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />

      <section className="aurora-bg border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
            How Can We Help You?
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            One stop solution for your company success
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            From custom Next.js storefronts to local Ottawa SEO, AI-search visibility, and GA4/GTM
            analytics, every engagement is engineered for speed and conversion.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#0b1224] p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-teal-500/20 text-teal-300 ring-1 ring-white/10">
                  <ServiceIcon name={service.iconName} />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white">{service.title}</h2>
                <p className="mt-1 text-xs font-semibold text-violet-300">{service.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/contact/?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-teal-200"
                  >
                    Request a quote for {service.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section matching FAQPage JSON-LD */}
      <section className="border-t border-white/10 bg-[#080e1e] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            {SERVICES_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-[#0b1224] p-6"
              >
                <h3 className="font-display text-lg font-bold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
