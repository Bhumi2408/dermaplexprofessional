import { absUrl } from "@/lib/seo";
import { siteRoutes } from "@/lib/routes";

// Static export writes this to /sitemap.xml at build time, so new pages and posts appear on every build.
export const dynamic = "force-static";

export default function sitemap() {
  const built = new Date();
  return siteRoutes().map((r) => ({
    url: absUrl(r.path),
    lastModified: r.date ? new Date(r.date) : built,
    changeFrequency: "daily",
    priority: r.priority,
  }));
}
