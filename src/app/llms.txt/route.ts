import { NextResponse } from 'next/server';

const LLMS_TXT = `# Go Digitally (godigitally.ca)

Go Digitally is an Ottawa digital agency and marketing partner for small businesses ("Your Digital Marketing Partner" — "We help you create your success").

## Services
- Design: Conversion-first UI/UX, responsive design systems, WCAG AA accessibility.
- Development: AI-assisted engineering with senior human verification — faster delivery, lower cost, Next.js, React, TypeScript, Cloudflare Workers.
- Marketing: Local Ottawa SEO, AI-search visibility (JSON-LD, llms.txt), GA4 & Google Tag Manager analytics.
- Social Media: Meta, Instagram & Pinterest campaigns and automated product feeds.
- eCommerce: Custom Next.js storefronts, Stripe checkout, Google/Meta/Pinterest merchant feeds.
- Help & Support (24x7): Always-on monitoring, updates, security & rapid support.

## Service Area
Ottawa, Kanata, Stittsville, Nepean, Barrhaven, Orleans, and Canada-wide.

## Recent Work
- smartdecor.store: 58-product custom zebra blinds eCommerce platform built solo (AI-assisted) with Next.js, Stripe, Cloudflare Workers, Google/Meta/Pinterest feeds, GA4/GTM, and local + AI-search SEO.
- janal.ca: Blinds eCommerce storefront.

## Contact
- Phone: 613-219-0408
- Request Quote: https://godigitally.ca/contact/
- Website: https://godigitally.ca/
`;

export async function GET() {
  return new NextResponse(LLMS_TXT, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
