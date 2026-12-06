import { updates } from "@/lib/data";
import { SITE_URL } from "@/lib/labels";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Partial dates (YYYY or YYYY-MM) are pinned to the first of the period for RSS.
const rfc822 = (d: string) => new Date(`${(d + "-01-01").slice(0, 10)}T00:00:00Z`).toUTCString();

export function GET() {
  const items = updates
    .map((u) => {
      const link = `${SITE_URL}/projects/${u.project.id}`;
      return `<item><title>${esc(`${u.project.company}: ${u.event}`)}</title><link>${link}</link><guid isPermaLink="false">${esc(`${u.project.id}:${u.date}:${u.event}`)}</guid><pubDate>${rfc822(u.date)}</pubDate><description>${esc(`Source: ${u.source.title} (${u.source.url})`)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SiliconSetu updates</title><link>${SITE_URL}/updates</link><description>Dated milestones of India's semiconductor projects, each with its source. Unofficial.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
