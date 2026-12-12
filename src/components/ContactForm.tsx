'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Web Design & UI/UX',
  'AI-Assisted Web Development',
  'Local & AI-Search SEO / Marketing',
  'Social Media & Product Feeds',
  'Custom eCommerce (Next.js + Stripe)',
  'Help & Support (24x7)',
];

const BUDGET_OPTIONS = [
  'Under CA$1,500',
  'CA$1,500 – CA$3,500',
  'CA$3,500 – CA$7,500',
  'CA$7,500+',
  'Monthly Retainer / Support',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  website: string; // honeypot
}

export default function ContactForm({ initialService }: { initialService?: string }) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: initialService || SERVICE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    message: '',
    website: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (initialService) {
      const match = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(initialService.toLowerCase())
      );
      if (match) {
        setForm((prev) => ({ ...prev, service: match }));
      }
    }
  }, [initialService]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    if (form.name.trim().length < 2) {
      setErrorMessage('Please enter your name.');
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    if (form.message.trim().length < 10) {
      setErrorMessage('Please share a brief description of your project (at least 10 characters).');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; id?: string };
      if (!res.ok || !data.ok) {
        setErrorMessage(data.error || 'Unable to submit your request. Please call 613-219-0408.');
        setStatus('error');
        return;
      }
      setReferenceId(data.id || '');
      setStatus('success');
    } catch {
      setErrorMessage('Network error while sending your request. Please try again or call 613-219-0408.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal-400/35 bg-teal-950/30 p-8 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-500/20 text-teal-300">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-white">
          Quote Request Received
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Thank you, <span className="font-semibold text-white">{form.name}</span>. Our Ottawa
          team will review your project details and reply within 1 business day.
        </p>
        {referenceId && (
          <p className="mt-3 font-mono text-xs text-teal-300">Reference: {referenceId}</p>
        )}
        <button
          type="button"
          onClick={() => {
            setForm({
              name: '',
              email: '',
              phone: '',
              service: SERVICE_OPTIONS[0],
              budget: BUDGET_OPTIONS[1],
              message: '',
              website: '',
            });
            setStatus('idle');
          }}
          className="mt-6 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Jane Doe"
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.ca"
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="613-555-0199"
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-teal-400 focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0b1224] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Estimated Budget
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white focus:border-teal-400 focus:outline-none"
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0b1224] text-white">
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your business, website goals, timeline, and whether you need eCommerce, SEO, or analytics..."
          className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
        />
      </div>

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:from-violet-500 hover:to-teal-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Request...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Request Quote
          </>
        )}
      </button>
    </form>
  );
}
