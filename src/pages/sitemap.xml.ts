import { getCollection } from 'astro:content';
import { topics } from '../lib/topics';
export async function GET({site}) {
  const work=await getCollection('work',({data})=>(!data.draft || process.env.SHOW_DRAFTS === "1"));
  const writing=await getCollection('writing',({data})=>(!data.draft || process.env.SHOW_DRAFTS === "1"));
  const routes=['/','/insights/','/work/','/writing/','/tools/','/lab/','/about/','/contact/',...topics.map(t=>`/insights/${t.slug}/`),...work.map(entry=>`/work/${entry.id}/`),...writing.map(entry=>`/writing/${entry.id}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route=>`<url><loc>${new URL('zayeem'+route,'https://mzayeem17.github.io/')}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
}
