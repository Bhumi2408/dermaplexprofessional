import { absUrl, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
