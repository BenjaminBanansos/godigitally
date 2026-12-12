export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  iconName: 'palette' | 'code' | 'trending' | 'share' | 'shopping' | 'headphones';
}

export interface PortfolioProject {
  id: string;
  name: string;
  url?: string;
  category: string;
  summary: string;
  results: string;
  techTags: string[];
  accent: 'violet' | 'teal' | 'indigo' | 'emerald';
  isPlaceholder?: boolean;
  metrics?: { label: string; value: string }[];
}

export interface LeaderMember {
  name: string;
  initials: string;
  role: string;
  focus: string;
  accent: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'Go Digitally',
  domain: 'godigitally.ca',
  url: 'https://godigitally.ca',
  phone: '613-219-0408',
  phoneHref: 'tel:+16132190408',
  email: 'hello@godigitally.ca',
  location: 'Ottawa, Ontario, Canada',
  serviceArea: ['Ottawa', 'Kanata', 'Stittsville', 'Nepean', 'Barrhaven', 'Orleans'],
  eyebrow: 'Your Digital Marketing Partner',
  headline: 'We help you create your success',
  subheadline:
    'Data-driven web engineering, AI-assisted delivery, and local + AI-search marketing that turn Ottawa small business goals into measurable growth.',
  socials: {
    facebook: 'https://www.facebook.com/godigitallyca',
    instagram: 'https://www.instagram.com/godigitallyca',
    linkedin: 'https://www.linkedin.com/company/godigitally',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'design',
    title: 'Design',
    tagline: 'Conversion-first UI/UX & brand systems',
    description:
      'Clean, modern interfaces tailored to your brand and engineered for clarity, accessibility, and customer action on every screen.',
    highlights: [
      'Responsive mobile-first layouts',
      'Design systems & brand identity',
      'WCAG AA contrast & accessibility',
    ],
    iconName: 'palette',
  },
  {
    id: 'development',
    title: 'Development',
    tagline: 'AI-assisted speed, human-verified quality',
    description:
      'We combine AI-assisted engineering with senior human code review to ship fast, lightweight Next.js & Cloudflare Workers sites at lower cost.',
    highlights: [
      'AI-assisted delivery, human-verified QA',
      'Next.js, React, TypeScript & Edge Workers',
      'Lighthouse 90+ speed & Core Web Vitals',
    ],
    iconName: 'code',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    tagline: 'Local SEO, AI-search visibility & analytics',
    description:
      'Data-driven growth built on clean GA4/GTM tracking, structured schema for Google and AI search engines, and Ottawa-focused local SEO.',
    highlights: [
      'SEO + AI-search optimization (llms.txt & JSON-LD)',
      'GA4 & Google Tag Manager conversion tracking',
      'Local Ottawa, Kanata & Stittsville search',
    ],
    iconName: 'trending',
  },
  {
    id: 'social-media',
    title: 'Social Media',
    tagline: 'Targeted campaigns & product feeds',
    description:
      'Consistent brand storytelling and automated catalog feeds across Meta, Instagram, and Pinterest that turn local attention into qualified leads.',
    highlights: [
      'Meta, Instagram & Pinterest campaign setup',
      'Automated product & catalog feeds',
      'Audience targeting & creative direction',
    ],
    iconName: 'share',
  },
  {
    id: 'ecommerce',
    title: 'eCommerce',
    tagline: 'Custom storefronts built to convert',
    description:
      'End-to-end online stores with custom product configurators, Stripe checkout, merchant feeds, and fast edge caching.',
    highlights: [
      'Custom Next.js + Stripe eCommerce',
      'Google, Meta & Pinterest Merchant feeds',
      'Cart, checkout & conversion optimization',
    ],
    iconName: 'shopping',
  },
  {
    id: 'support',
    title: 'Help & Support (24x7)',
    tagline: 'Always-on care for your digital presence',
    description:
      'Proactive uptime monitoring, security updates, content changes, and rapid troubleshooting whenever your business needs us.',
    highlights: [
      '24/7 monitoring & rapid incident response',
      'Edge security headers & SSL management',
      'Ongoing updates & growth iterations',
    ],
    iconName: 'headphones',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'smartdecor',
    name: 'Smart Decor Home Interiors',
    url: 'https://smartdecor.store',
    category: 'Custom eCommerce Platform',
    summary:
      '58-product custom zebra blinds eCommerce platform built solo with AI-assisted engineering: custom size configurator, Stripe checkout, Google/Meta/Pinterest feeds, GA4/GTM, and local + AI-search SEO.',
    results: '58 custom SKUs · Full Stripe checkout · Automated Google/Meta/Pinterest feeds · Local + AI-search SEO',
    techTags: ['Next.js', 'TypeScript', 'Stripe', 'Cloudflare Workers', 'GA4 / GTM', 'AI-Search SEO'],
    accent: 'violet',
    metrics: [
      { label: 'Catalog', value: '58 Products' },
      { label: 'Channels', value: 'Google · Meta · Pinterest' },
      { label: 'Delivery', value: 'AI-Assisted Solo Build' },
    ],
  },
  {
    id: 'janal',
    name: 'Janal Window Coverings',
    url: 'https://janal.ca',
    category: 'Blinds eCommerce',
    summary:
      'Modern eCommerce storefront for custom window blinds and shades, streamlined for online discovery, clear product browsing, and customer quote/order workflows.',
    results: 'Streamlined blinds eCommerce catalog · Mobile-first browsing · Ottawa & Canadian market ready',
    techTags: ['eCommerce', 'Responsive UI', 'Product Catalog', 'SEO'],
    accent: 'teal',
    metrics: [
      { label: 'Focus', value: 'Blinds eCommerce' },
      { label: 'Experience', value: 'Mobile-First' },
      { label: 'Region', value: 'Canada' },
    ],
  },
  {
    id: 'client-slot-1',
    name: 'Ottawa Local Service Showcase',
    category: 'Client Showcase Slot',
    summary:
      'Reserved portfolio slot for an upcoming Ottawa small business transformation — fast Next.js landing system, local SEO schema, and conversion-tracked quote funnel.',
    results: 'Slot available · Built with AI-assisted velocity & human-verified QA',
    techTags: ['Next.js', 'Tailwind CSS', 'Local SEO', 'GA4'],
    accent: 'indigo',
    isPlaceholder: true,
  },
  {
    id: 'client-slot-2',
    name: 'B2B & Retail Growth Showcase',
    category: 'Client Showcase Slot',
    summary:
      'Reserved portfolio slot for a custom web application or digital marketing engagement in the National Capital Region.',
    results: 'Slot available · Ready for your business launch',
    techTags: ['Cloudflare Workers', 'TypeScript', 'AI-Search', 'GTM'],
    accent: 'emerald',
    isPlaceholder: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Audit your market, Ottawa competitors, and conversion goals.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Craft high-contrast, mobile-first UI/UX built for clarity.',
  },
  {
    step: '03',
    title: 'Build (AI-assisted)',
    description: 'Accelerate delivery with AI-assisted code & senior human review.',
  },
  {
    step: '04',
    title: 'Test',
    description: 'Verify accessibility, mobile layouts, analytics, and Core Web Vitals.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Deploy to Cloudflare edge workers with SEO & AI-search schema live.',
  },
  {
    step: '06',
    title: 'Grow',
    description: 'Track GA4/GTM funnels and iterate on campaigns that convert.',
  },
];

export const STATS_BAR = [
  { value: '58', label: 'Custom SKUs Launched on Smart Decor' },
  { value: 'AI + Human', label: 'Faster Delivery, Verified Quality' },
  { value: '90+', label: 'Lighthouse Performance Target' },
  { value: '24/7', label: 'Dedicated Support & Monitoring' },
];

export const LEADERSHIP_TEAM: LeaderMember[] = [
  {
    name: 'Edveena Wilson',
    initials: 'EW',
    role: 'Chief Operating Officer (COO)',
    focus: 'Operations, client delivery & strategic execution across every engagement.',
    accent: 'from-violet-500 to-indigo-600',
  },
  {
    name: 'Benjamin Banansos',
    initials: 'BB',
    role: 'Digital Marketing Officer / Head of Marketing',
    focus: 'Full-funnel growth, SEO, AI-search visibility, paid feeds & eCommerce strategy.',
    accent: 'from-teal-400 to-cyan-600',
  },
  {
    name: 'Binoy Banansos',
    initials: 'BB',
    role: 'Director of Data Engineering & Analytics',
    focus: 'GA4/GTM telemetry, data pipelines, attribution & measurable ROI.',
    accent: 'from-indigo-500 to-violet-600',
  },
  {
    name: 'Abel Joy',
    initials: 'AJ',
    role: 'Director of Design',
    focus: 'Visual systems, accessible UI/UX & conversion-focused brand experiences.',
    accent: 'from-fuchsia-500 to-violet-600',
  },
  {
    name: 'Ajeesh George',
    initials: 'AG',
    role: 'Director of Development',
    focus: 'Next.js architecture, Cloudflare Workers edge engineering & AI-assisted QA.',
    accent: 'from-emerald-400 to-teal-600',
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: 'How does AI-assisted development benefit my Ottawa small business?',
    answer:
      'AI-assisted engineering lets our senior team scaffold, test, and iterate faster—reducing build timelines and overall project cost—while every line of code, design detail, and SEO tag is human-verified before launch.',
  },
  {
    question: 'What is AI-search visibility and why does it matter?',
    answer:
      'Modern customers search using both Google and AI assistants like ChatGPT, Claude, and Perplexity. We structure your site with clean JSON-LD schema, llms.txt, and semantic HTML so both traditional search engines and AI crawlers accurately understand and recommend your business.',
  },
  {
    question: 'Do you build custom eCommerce websites like smartdecor.store?',
    answer:
      'Yes. We build custom Next.js eCommerce platforms with Stripe checkout, custom product configurators, automated Google/Meta/Pinterest product feeds, and GA4/GTM conversion tracking—deployed on Cloudflare Workers for fast global and local load times.',
  },
  {
    question: 'Which areas around Ottawa do you serve?',
    answer:
      'Go Digitally serves small and growing businesses across Ottawa, Kanata, Stittsville, Nepean, Barrhaven, Orleans, and across Canada.',
  },
  {
    question: 'How do I request a quote or start a project?',
    answer:
      'Use our Request Quote form on the Contact page or call us directly at 613-219-0408. We respond quickly with a clear scope, timeline, and transparent pricing.',
  },
];
