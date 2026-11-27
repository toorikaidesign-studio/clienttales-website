// /llms-full.txt: everything an AI assistant needs to describe ClientTales accurately, in one plain-text file.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { industries } from '../data/industries';
import { alternatives, checked } from '../data/alternatives';
import { site as S, pages } from '../data/site';

const pricingFaqs = [
  ['Is the free plan free forever?', 'Yes. No card needed and no time limit.'],
  ['Which payment methods are accepted?', 'In India: UPI, cards and net banking, billed in INR with a GST invoice. Outside India: cards, billed in USD.'],
  ['Can I cancel any time?', 'Yes. Plans stay active until the end of the paid period.'],
  ['Is there a lifetime deal?', 'A limited Founders\' lifetime deal is offered to the first 250 customers: Lifetime Starter ₹14,999 or Lifetime Growth ₹29,999, one-time.'],
];

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const u = (p: string) => `${S.url}${p}`;
  const out: string[] = [];
  out.push(`# ${S.name}`, '', `> ${S.summary}`, '');
  out.push('## Key facts', ...S.keyFacts.map((f) => `- ${f}`), '');
  out.push('## Plans and pricing', `Source: ${u('/pricing/')}`, '');
  S.plans.forEach((p) => out.push(`- **${p.name}** (${p.inr} / ${p.usd}): ${p.includes}`));
  out.push('', 'Yearly billing gives 2 months free. INR prices exclude 18% GST.', '');
  out.push('### Pricing FAQ', ...pricingFaqs.flatMap(([q, a]) => [`**${q}** ${a}`, '']));
  out.push('## Main pages', ...[...pages.product, ...pages.resources, ...pages.company].map((p) => `- ${p.name} (${u(p.path)}): ${p.desc}`), '');

  out.push('## Who ClientTales is for', '');
  for (const i of industries) {
    out.push(`### ${i.name}`, `URL: ${u(`/testimonial-software-for-${i.slug}/`)}`, i.sub.replace(/<[^>]+>/g, ''), '');
    out.push('How they use it:', ...i.uses.map((x) => `- ${x.t}: ${x.p}`), '');
    i.faqs.forEach((f) => out.push(`**${f.q}** ${f.a}`, ''));
  }

  out.push('## Comparisons with other testimonial tools', `Competitor details checked ${checked}; confirm on each company's website.`, '');
  for (const a of alternatives) {
    out.push(`### ClientTales vs ${a.name}`, `URL: ${u(`/${a.slug}-alternative/`)}`, a.intro,
      `- ${a.name}: ${a.focus}. Free: ${a.free}. Paid from ${a.paidFrom}. Source: ${a.source.url}`,
      `- ${a.name} may suit you better if: ${a.betterFit.join('; ')}.`, '');
  }

  out.push('## Blog articles', '');
  for (const p of posts) {
    out.push(`### ${p.data.title}`, `URL: ${u(`/blog/${p.id}/`)} · Published ${p.data.pubDate.toISOString().slice(0, 10)}`, '', (p.body ?? '').trim(), '');
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
