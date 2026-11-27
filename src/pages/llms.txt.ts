// /llms.txt: a plain-text guide to ClientTales for AI assistants and AI search (see llmstxt.org).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { industries } from '../data/industries';
import { alternatives } from '../data/alternatives';
import { site as S, pages } from '../data/site';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const u = (p: string) => `${S.url}${p}`;
  const lines = [
    `# ${S.name}`,
    '',
    `> ${S.summary}`,
    '',
    ...S.keyFacts.map((f) => `- ${f}`),
    '',
    '## Product',
    ...pages.product.map((p) => `- [${p.name}](${u(p.path)}): ${p.desc}`),
    '',
    '## Pricing',
    `- [Pricing](${u('/pricing/')}): ${S.pricingLine}`,
    '',
    '## Who it is for',
    `- [Agencies](${u('/agencies/')}): White-label testimonial software for marketing and branding agencies.`,
    ...industries.map((i) => `- [${i.name}](${u(`/testimonial-software-for-${i.slug}/`)}): ${i.description}`),
    '',
    '## Comparisons',
    `- [All tools compared](${u('/compare/')}): Honest comparison of ClientTales, Senja, Testimonial.to, Famewall and WiserReview.`,
    ...alternatives.map((a) => `- [${a.name} alternative](${u(`/${a.slug}-alternative/`)}): ${a.description}`),
    '',
    '## Guides and free resources',
    ...pages.resources.map((p) => `- [${p.name}](${u(p.path)}): ${p.desc}`),
    ...posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Company',
    ...pages.company.map((p) => `- [${p.name}](${u(p.path)}): ${p.desc}`),
    '',
    '## Optional',
    `- [Full text for AI (llms-full.txt)](${u('/llms-full.txt')}): Product details, pricing, FAQs and full blog articles in one file.`,
    `- [Sitemap](${u('/sitemap.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
