import type { PortfolioProject } from '@/lib/site-data';

const ACCENT_CLASSES: Record<PortfolioProject['accent'], string> = {
  violet: 'from-violet-600/30 via-indigo-900/40 to-slate-900/90 border-violet-500/25',
  teal: 'from-teal-500/25 via-cyan-950/50 to-slate-900/90 border-teal-400/25',
  indigo: 'from-indigo-500/20 via-slate-900/70 to-slate-950/90 border-indigo-400/20',
  emerald: 'from-emerald-500/20 via-slate-900/70 to-slate-950/90 border-emerald-400/20',
};

export default function PortfolioMockup({ project }: { project: PortfolioProject }) {
  const domainLabel = project.url
    ? project.url.replace(/^https?:\/\//, '')
    : 'your-business.ca';

  return (
    <div
      className={`relative overflow-hidden rounded-xl border bg-gradient-to-br p-3.5 ${ACCENT_CLASSES[project.accent]}`}
      aria-hidden="true"
    >
      {/* Browser chrome */}
      <div className="mb-3 flex items-center justify-between rounded-lg bg-slate-950/70 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="truncate rounded bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
          {domainLabel}
        </span>
        <span className="text-[10px] text-teal-300">
          {project.isPlaceholder ? 'Slot' : 'Live'}
        </span>
      </div>

      {/* Bespoke mini UI preview */}
      {project.id === 'smartdecor' ? (
        <div className="space-y-2.5 rounded-lg border border-white/10 bg-slate-950/80 p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                Smart Decor · 58 SKUs
              </div>
              <div className="text-xs font-bold text-white">Custom Zebra Shades Configurator</div>
            </div>
            <span className="rounded-md bg-violet-600/30 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
              Stripe Ready
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-teal-400/70" />
              <div className="mt-1.5 text-[10px] font-semibold text-white">Translucent</div>
              <div className="text-[9px] text-slate-400">23 styles</div>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-violet-400/70" />
              <div className="mt-1.5 text-[10px] font-semibold text-white">Darkening</div>
              <div className="text-[9px] text-slate-400">21 styles</div>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-1.5 w-8 rounded bg-indigo-400/70" />
              <div className="mt-1.5 text-[10px] font-semibold text-white">Blackout</div>
              <div className="text-[9px] text-slate-400">14 styles</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-300">
            <span>Google · Meta · Pinterest Feeds</span>
            <span className="text-emerald-300">GA4 + GTM Active</span>
          </div>
        </div>
      ) : project.id === 'janal' ? (
        <div className="space-y-2.5 rounded-lg border border-white/10 bg-slate-950/80 p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                Janal.ca
              </div>
              <div className="text-xs font-bold text-white">Custom Blinds &amp; Shades Storefront</div>
            </div>
            <span className="rounded-md bg-teal-500/20 px-2 py-0.5 text-[10px] font-semibold text-teal-200">
              eCommerce
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-8 rounded bg-gradient-to-r from-teal-500/20 to-slate-800" />
              <div className="mt-1.5 text-[10px] font-medium text-white">Window Blinds Catalog</div>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 p-2">
              <div className="h-8 rounded bg-gradient-to-r from-violet-500/20 to-slate-800" />
              <div className="mt-1.5 text-[10px] font-medium text-white">Quote &amp; Order Flow</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-300">
            <span>Responsive Storefront</span>
            <span className="text-teal-300">Ottawa &amp; Canada</span>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[124px] flex-col justify-between rounded-lg border border-dashed border-white/15 bg-slate-950/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              Client Case Study Slot
            </span>
            <span className="text-[10px] text-slate-400">Available</span>
          </div>
          <div className="space-y-1.5 py-2">
            <div className="h-2.5 w-3/4 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/5" />
          </div>
          <div className="text-[10px] text-slate-400">
            Next.js · Edge Workers · Local &amp; AI-Search SEO
          </div>
        </div>
      )}
    </div>
  );
}
