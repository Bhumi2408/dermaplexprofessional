import { collections, subSections } from "@/lib/data";
import { posts, postPath } from "@/lib/blog";

// Every public page of the site, used by the sitemap and llms.txt.
export function siteRoutes() {
  return [
    { path: "/", title: "Home", priority: 1 },
    { path: "/about/", title: "About Us", priority: 0.8 },
    { path: "/products/", title: "Our Products", priority: 0.9 },
    ...collections.flatMap((c) => [
      { path: `/products/${c.key}/`, title: c.title, priority: 0.8 },
      ...subSections(c.key)
        .filter((s) => s.ownPage)
        .map((s) => ({ path: `/products/${c.key}/${s.slug}/`, title: s.name, priority: 0.7 })),
    ]),
    { path: "/private-label/", title: "Private Label Manufacturing", priority: 0.9 },
    { path: "/skincare-guide/", title: "Skincare Guide", priority: 0.6 },
    { path: "/blog/", title: "Blog", priority: 0.7 },
    ...posts.map((p) => ({ path: postPath(p.slug), title: p.title, priority: 0.7, date: p.date })),
    { path: "/contact/", title: "Contact Us", priority: 0.8 },
  ];
}
