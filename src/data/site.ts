// Shared facts about ClientTales, used by llms.txt and llms-full.txt.
// Keep this in step with the Pricing page and the app's packages.

export const site = {
  name: 'ClientTales',
  url: 'https://clienttales.com',
  summary:
    'ClientTales is testimonial and case study software for agencies, consultants and service businesses. It collects client testimonials, video and voice stories, reviews and star ratings over WhatsApp, email or a QR code, turns them into case studies with an AI story builder (client-approved), and shows them on any website with widgets and a hosted Wall of Love. Made in India, priced in INR and USD.',
  keyFacts: [
    'Website: https://clienttales.com · App: https://app.clienttales.com',
    'Collect: WhatsApp, email and QR code requests; text, video and voice notes; star ratings; NPS surveys that route promoters to a story request',
    'Import: X posts automatically; Google reviews, LinkedIn recommendations and other sites through a browser extension',
    'Share: 8 widget styles (Wall of Love, grid, list, carousel, marquee, single card, rating badge, popup), hosted Wall of Love page, image cards, case study pages and PDFs, custom domains',
    'Agencies: white-label workspaces, client approval portals and monthly reports',
    'Developers: REST API and an MCP server for AI assistants (Growth plan and above)',
    'Trust: clients approve every story before it is published and can withdraw it at any time; the AI only reshapes what the client said',
    'Billing: INR with GST invoices (UPI, cards, net banking) for India; USD elsewhere',
  ],
  pricingLine:
    'Free plan (10 stories, 1 widget). Starter ₹799/month ($9). Growth ₹1,999/month ($24). Agency ₹4,999/month ($59). Yearly billing gives 2 months free. INR prices exclude 18% GST.',
  plans: [
    { name: 'Free', inr: '₹0', usd: '$0', includes: '10 stories, 1 widget, text stories and star ratings, 1 NPS survey and 1 case study, ClientTales branding' },
    { name: 'Starter', inr: '₹799/month', usd: '$9/month', includes: 'Unlimited text stories, 10 video stories, 3 widgets, 100 WhatsApp/email requests a month, remove branding, 1 seat' },
    { name: 'Growth', inr: '₹1,999/month', usd: '$24/month', includes: 'Unlimited video and voice, AI story builder and case studies, unlimited widgets, imports, API and analytics, 1,000 requests a month, 3 seats' },
    { name: 'Agency', inr: '₹4,999/month', usd: '$59/month', includes: 'Everything in Growth, 10 client workspaces, white-label and custom domains, client portals and reports, 5,000 requests a month, 10 seats' },
  ],
};

type Link = { name: string; path: string; desc: string };
export const pages: Record<'product' | 'resources' | 'company', Link[]> = {
  product: [
    { name: 'Home', path: '/', desc: 'Overview of ClientTales and the story builder demo.' },
    { name: 'Features', path: '/features/', desc: 'Collect, import, manage, share, NPS surveys and analytics.' },
    { name: 'Widgets & Wall of Love', path: '/widgets/', desc: '8 testimonial widget styles and a hosted Wall of Love, embedded with one line of code.' },
    { name: 'Video testimonials', path: '/video-testimonials/', desc: 'Clients record video testimonials or voice notes on any phone, with no app.' },
    { name: 'Case study generator', path: '/case-studies/', desc: 'AI turns a client\'s answers into a before, change, result case study that the client approves.' },
    { name: 'NPS surveys', path: '/nps-surveys/', desc: 'NPS surveys that invite promoters to share a testimonial and keep other feedback private.' },
    { name: 'Integrations', path: '/integrations/', desc: 'WordPress, Webflow, Wix, Shopify, Framer, WhatsApp, X imports, REST API and MCP server.' },
    { name: 'Changelog', path: '/changelog/', desc: 'New features and improvements.' },
  ],
  resources: [
    { name: 'Blog', path: '/blog/', desc: 'Guides on testimonials, case studies and social proof.' },
    { name: 'Testimonial questions', path: '/testimonial-questions/', desc: '18 testimonial questions plus WhatsApp and email request templates.' },
    { name: 'Free testimonial writer', path: '/tools/testimonial-writer/', desc: 'Free browser tool that turns real client feedback into a testimonial draft for the client to approve.' },
  ],
  company: [
    { name: 'About', path: '/about/', desc: 'Why ClientTales was built.' },
    { name: 'Contact', path: '/contact/', desc: 'WhatsApp, email and demo requests.' },
  ],
};
