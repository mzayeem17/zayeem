import { getCollection } from 'astro:content';
export async function GET({site}) {
  const work=await getCollection('work',({data})=>!data.draft);
  const writing=await getCollection('writing',({data})=>!data.draft);
  const routes=['/','/insights/','/work/','/writing/','/tools/','/lab/','/open-source/','/about/','/contact/',...work.map(entry=>`/work/${entry.id}/`),...writing.map(entry=>`/writing/${entry.id}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route=>`<url><loc>${new URL('zayeem'+route,'https://mzayeem17.github.io/')}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
}
