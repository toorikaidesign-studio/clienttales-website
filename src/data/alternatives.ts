// Competitor alternative pages: /<slug>-alternative/
// Keep facts limited to what each company publishes. Prices were checked in November 2026;
// re-check them before changing this file, and update `checked`.

export interface Alternative {
  slug: string;
  name: string;
  title: string;
  description: string;
  free: string;
  paidFrom: string;
  focus: string;
  source: { label: string; url: string };
  intro: string;
  whySwitch: { t: string; p: string }[];
  betterFit: string[];
  faqs: { q: string; a: string }[];
}

export const checked = 'November 2026';

export const alternatives: Alternative[] = [
  {
    slug: 'senja',
    name: 'Senja',
    title: 'Senja Alternative for India: ClientTales | Honest Comparison',
    description: 'Looking for a Senja alternative? Compare ClientTales and Senja on pricing, free plans, INR billing, WhatsApp collection and case studies.',
    free: 'Up to 15 testimonials',
    paidFrom: '$29/month (Pro $59/month)',
    focus: 'Testimonial collection and Walls of Love for creators, SaaS and businesses',
    source: { label: 'Senja help centre: free vs paid plans', url: 'https://support.senja.io/articles/what-are-the-differences-between-the-free-and-paid-plans-sdcfs' },
    intro: 'Senja is a popular, well-built testimonial tool. If you\'re an Indian agency, consultant or service business, ClientTales may suit you better: it\'s priced in INR, collects over WhatsApp and turns feedback into full case studies.',
    whySwitch: [
      { t: 'INR pricing and GST invoices', p: 'Starter is ₹799/month, paid by UPI, card or net banking, with a GST invoice.' },
      { t: 'WhatsApp-first collection', p: 'A ready-written WhatsApp request with your link, because that\'s where Indian clients reply.' },
      { t: 'Story-led case studies', p: 'Guided before → change → result questions and an AI story builder for proposals and LinkedIn.' },
      { t: 'Agency mode', p: 'White-label workspaces, client portals and monthly reports for agencies.' },
    ],
    betterFit: [
      'You\'re a creator or SaaS company that\'s happy paying in USD',
      'You want a mature tool with a large integration ecosystem',
      'You mainly need short testimonials rather than case studies',
    ],
    faqs: [
      { q: 'Is ClientTales cheaper than Senja?', a: 'For Indian customers, usually yes. ClientTales Starter is ₹799/month (about $9), and Senja\'s paid plans start at $29/month, as listed on its help centre in November 2026. Compare the features you need on both sites.' },
      { q: 'Can I move my testimonials from Senja?', a: 'Yes. Export your testimonials from Senja and import them into ClientTales. Contact us and we\'ll help with the move for free.' },
      { q: 'Does ClientTales have a Wall of Love?', a: 'Yes. Every plan includes a hosted Wall of Love page and embeddable widgets.' },
    ],
  },
  {
    slug: 'testimonial-to',
    name: 'Testimonial.to',
    title: 'Testimonial.to Alternative for India: ClientTales',
    description: 'Looking for a Testimonial.to alternative? Compare ClientTales and Testimonial.to on price, free plan, INR billing, WhatsApp requests and case studies.',
    free: '10 text and 2 video testimonials',
    paidFrom: '$25/month (Ultimate $50/month, per space)',
    focus: 'Simple video and text testimonial collection, popular with SaaS and creators',
    source: { label: 'Testimonial.to pricing (via xpay pricing tracker)', url: 'https://www.xpay.sh/saas-pricing/testimonial-to/' },
    intro: 'Testimonial.to made video testimonials easy for thousands of businesses. ClientTales takes a different angle for service businesses: WhatsApp requests, voice notes and full case studies, priced in INR.',
    whySwitch: [
      { t: 'Priced for Indian businesses', p: 'INR pricing from ₹799/month, with GST invoices and UPI.' },
      { t: 'Voice notes as well as video', p: 'Clients who won\'t go on camera can send a 60-second voice note.' },
      { t: 'Case studies, not just clips', p: 'Turn answers into structured stories, PDFs and LinkedIn image cards.' },
      { t: 'NPS routing', p: 'Ask happy clients first and route lower scores to you privately.' },
    ],
    betterFit: [
      'Video testimonials are your only focus',
      'You want a long-established, widely used tool',
      'USD billing works fine for your business',
    ],
    faqs: [
      { q: 'How does ClientTales pricing compare with Testimonial.to?', a: 'ClientTales starts at ₹799/month (about $9). Testimonial.to\'s paid plans start at $25/month per space, according to public pricing data checked in November 2026.' },
      { q: 'Does ClientTales support video testimonials?', a: 'Yes. Clients record on their phone in the browser. Starter includes 10 videos, and Growth and above include unlimited video and voice.' },
      { q: 'Can I import my existing testimonials?', a: 'Yes. Export from Testimonial.to and import into ClientTales, or ask us to help with the move.' },
    ],
  },
  {
    slug: 'famewall',
    name: 'Famewall',
    title: 'Famewall Alternative: ClientTales for Service Businesses',
    description: 'Looking for a Famewall alternative? Compare ClientTales and Famewall on pricing, workspaces, WhatsApp collection, case studies and INR billing.',
    free: '10 text and 1 video testimonial',
    paidFrom: '$11.99/month',
    focus: 'Low-cost testimonial walls with multiple workspaces',
    source: { label: 'Famewall comparison page', url: 'https://famewall.io/compare/testimonial-to-alternative' },
    intro: 'Famewall is a budget-friendly way to build a testimonial wall. ClientTales is priced similarly in INR, and adds WhatsApp requests, voice notes, NPS surveys and a case study builder for service businesses.',
    whySwitch: [
      { t: 'Similar price, more depth', p: 'Starter is ₹799/month, with guided story questions and case studies on Growth.' },
      { t: 'WhatsApp and voice notes', p: 'Collect where clients reply, in the format they prefer.' },
      { t: 'Client portals for agencies', p: 'Clients approve stories and see monthly reports under your brand.' },
      { t: 'GST invoices', p: 'Billed in INR with proper invoices for Indian businesses.' },
    ],
    betterFit: [
      'You only need a simple testimonial wall',
      'You want the lowest USD price for multiple workspaces',
    ],
    faqs: [
      { q: 'Is ClientTales more expensive than Famewall?', a: 'They\'re in a similar range. ClientTales Starter is ₹799/month (about $9), and Famewall lists plans from $11.99/month. Check both for the features you need.' },
      { q: 'Does ClientTales support multiple brands?', a: 'Yes. The Agency plan includes 10 client workspaces with white-label branding.' },
      { q: 'Can I keep my existing testimonials?', a: 'Yes. Export them from Famewall and import them into ClientTales. We can help for free.' },
    ],
  },
  {
    slug: 'wiserreview',
    name: 'WiserReview',
    title: 'WiserReview Alternative for Service Businesses | ClientTales',
    description: 'Looking for a WiserReview alternative for a service business? Compare ClientTales and WiserReview on focus, WhatsApp requests, case studies and pricing.',
    free: 'Free plan available',
    paidFrom: '$9/month',
    focus: 'Review management for online stores and businesses, with WhatsApp, email and link requests',
    source: { label: 'WiserReview overview (WiserNotify blog)', url: 'https://wisernotify.com/blog/reputationstacker-alternatives/' },
    intro: 'WiserReview is a strong, affordable choice for ecommerce reviews, and it already supports WhatsApp requests. ClientTales is built for service businesses that need stories and case studies rather than product reviews.',
    whySwitch: [
      { t: 'Built for services, not products', p: 'Guided story questions for agencies, consultants, coaches and clinics.' },
      { t: 'Case study builder', p: 'Turn answers into before → change → result stories and PDFs.' },
      { t: 'Agency mode', p: 'White-label workspaces and client approval portals.' },
      { t: 'INR pricing', p: 'From ₹799/month with GST invoices.' },
    ],
    betterFit: [
      'You run an online store and need product reviews after every order',
      'You want reviews triggered automatically by ecommerce platforms',
    ],
    faqs: [
      { q: 'What is the main difference between ClientTales and WiserReview?', a: 'WiserReview focuses on review management, especially for online stores. ClientTales focuses on client stories and case studies for service businesses.' },
      { q: 'Do both support WhatsApp?', a: 'Yes. WiserReview supports WhatsApp review requests, and ClientTales includes ready-written WhatsApp story requests.' },
      { q: 'Which is cheaper?', a: 'Both start at around $9/month. ClientTales is billed in INR (₹799/month) with GST invoices for Indian customers.' },
    ],
  },
];
