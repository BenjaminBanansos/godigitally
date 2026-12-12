import type { Metadata } from 'next';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Request Quote & Contact | Ottawa Digital Agency',
  description:
    'Request a quote from Go Digitally in Ottawa. Call 613-219-0408 or send your project details for web design, AI-assisted development, eCommerce, or SEO.',
  alternates: { canonical: '/contact/' },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="aurora-bg border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">
            Start Your Project
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Request a Quote
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Tell us about your Ottawa business and goals. We will reply with a clear plan,
            timeline, and transparent estimate—no obligation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="space-y-6 rounded-2xl border border-white/10 bg-[#0b1224] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">Direct Contact</h2>
                <p className="text-sm text-slate-300">
                  Prefer to talk through your project right away? Call us directly or reach out
                  using the quote form.
                </p>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="mt-0.5 block text-base font-bold text-white hover:text-teal-300"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block text-sm font-medium text-white hover:text-teal-300"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Service Area
                      </p>
                      <p className="mt-0.5 text-sm text-slate-300">
                        {SITE_CONFIG.serviceArea.join(', ')} &amp; Canada-wide
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Support
                      </p>
                      <p className="mt-0.5 text-sm text-slate-300">
                        24x7 monitoring &amp; support for active clients
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#0b1224] p-6 sm:p-8">
                <h2 className="mb-6 font-display text-2xl font-bold text-white">
                  Tell Us About Your Project
                </h2>
                <ContactForm initialService={params?.service} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
