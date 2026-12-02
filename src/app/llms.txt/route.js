import { contact, collections, brands } from "@/lib/data";
import { posts, postPath } from "@/lib/blog";
import { absUrl, SITE_NAME } from "@/lib/seo";
import { siteRoutes } from "@/lib/routes";

// /llms.txt: a plain-text site summary for AI assistants (llmstxt.org format), built from site data.
export const dynamic = "force-static";

export function GET() {
  const pages = siteRoutes().filter((r) => !r.path.startsWith("/blog/") || r.path === "/blog/");
  const body = `# ${SITE_NAME}

> ${SITE_NAME} is a New Delhi-based brand that makes salon-grade skin care, hair care and personal care products, with ${brands.length} ranges: ${brands.map((b) => b.name).join(", ")}. It also makes products for other brands through its private label service.

## Pages
${pages.map((r) => `- [${r.title}](${absUrl(r.path)})`).join("\n")}

## Product ranges
${collections.map((c) => `- ${c.title}: ${c.subs.join(", ")}`).join("\n")}

## Blog
${posts.map((p) => `- [${p.heading}](${absUrl(postPath(p.slug))}): ${p.description}`).join("\n")}

## Contact
- Phone: ${contact.phone}
- Email: ${contact.email}
- Address: ${contact.address.join(" ")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
