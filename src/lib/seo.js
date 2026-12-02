import { brands, contact, socialLinks } from "@/lib/data";

// Live domain. Canonicals, the sitemap, robots.txt, llms.txt and JSON-LD are all built from it.
export const SITE_URL = "https://dermaplexprofessional.in";
export const SITE_NAME = "Dermaplex Professional";

// Absolute URL for a site path. Paths end in "/" to match the static export (trailingSlash).
export const absUrl = (path = "/") => SITE_URL + path;

// Canonical link for a page, e.g. canonical("/about/").
export const canonical = (path) => ({ alternates: { canonical: path } });

// Renders a JSON-LD <script>. "<" is escaped so text can never close the script tag early.
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// FAQPage schema from the same { q, a } list the page shows, so the two never drift apart.
export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: absUrl("/"),
  logo: absUrl("/logo.jpg"),
  email: contact.email,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "L-11, Rohtak Road, Udyog Nagar Industrial Area, Near Udyog Nagar Metro Station",
    addressLocality: "New Delhi",
    postalCode: "110041",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: contact.phone,
    email: contact.email,
    contactType: "customer service",
    areaServed: "IN",
  },
  brand: brands.map((b) => ({ "@type": "Brand", name: b.name })),
  sameAs: socialLinks.map(([, href]) => href),
};
