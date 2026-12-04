// Blog posts. Each post's content lives in its own route under src/app/blog/<slug>/page.js;
// this list feeds the blog index, the sitemap and llms.txt.
export const posts = [
  {
    slug: "3rd-party-skin-care-products-manufacturer",
    title: "Best 3rd Party Skin Care Products Manufacturer in Delhi",
    heading: "3rd Party Skin Care Products Manufacturer in Delhi: Launch Your Own Brand with Dermaplex Professional",
    description:
      "Need a 3rd party skin care products manufacturer in Delhi? Dermaplex Professional makes salon-grade face washes, facial kits & more for your brand.",
    keywords: ["3rd Party Skin Care Products Manufacturer", "3rd Party Skin Care Products Manufacturer In Delhi"],
    date: "2026-12-02",
    image: "/blog/3rd-party-skin-care-products-manufacturer.webp",
    category: "Manufacturing",
  },
  {
    slug: "shampoo-manufacturer-in-delhi",
    title: "Best Shampoo Manufacturer in Delhi NCR | Dermaplex",
    heading: "Shampoo Manufacturer in Delhi – Dermaplex Professional",
    description:
      "Looking for a shampoo manufacturer in Delhi? Get professional hair care products and private label solutions from Dermaplex Professional. Enquire now!",
    keywords: ["Shampoo Manufacturer in Delhi", "Best Shampoo Manufacturer in Delhi NCR"],
    date: "2026-12-04",
    image: "/blog/shampoo-manufacturer-in-delhi.webp",
    category: "Manufacturing",
  },
];

export const postPath = (slug) => `/blog/${slug}/`;
export const findPost = (slug) => posts.find((p) => p.slug === slug);
