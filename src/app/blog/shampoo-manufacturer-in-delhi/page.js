import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { findPost, postPath } from "@/lib/blog";
import { JsonLd, SITE_NAME } from "@/lib/seo";

const post = findPost("shampoo-manufacturer-in-delhi");
const path = postPath(post.slug);

export const metadata = {
  title: post.title,
  description: post.description,
  keywords: post.keywords,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title: post.title,
    description: post.description,
    url: path,
    images: [post.image],
    publishedTime: post.date,
  },
};

// Shown on the page and used for the FAQPage schema below, so both carry the same text.
const faqs = [
  {
    q: "Who is a reliable shampoo manufacturer in Delhi?",
    a: "Dermaplex Professional is a Delhi-based professional hair care brand offering shampoo products and private label manufacturing solutions for businesses interested in developing their own hair care collections.",
  },
  {
    q: "How can I start my own shampoo brand in India?",
    a: "You can start by selecting a manufacturing partner, choosing suitable shampoo formulations, finalising packaging and preparing your brand labels. Private label manufacturing can help you launch products without setting up your own factory.",
  },
  {
    q: "What is private label shampoo manufacturing?",
    a: "Private label shampoo manufacturing is a process in which a manufacturer produces and supplies shampoo products that another business can sell under its own brand name.",
  },
  {
    q: "Does Dermaplex Professional offer private label manufacturing?",
    a: "Yes. Dermaplex offers private label solutions for hair care products. Selected products are supplied without labels so businesses can add their own branding.",
  },
  {
    q: "What types of shampoos does Dermaplex Professional offer?",
    a: "Dermaplex offers Keratin Shampoo, Moisturizing Shampoo, Biotin Shampoo, Nano Plastia Shampoo and Keratin Shampoo 300g.",
  },
  {
    q: "What is the difference between keratin shampoo and moisturizing shampoo?",
    a: "Keratin shampoo is generally selected for hair care routines focused on smoothness and manageability, while moisturizing shampoo is designed for cleansing alongside moisture-focused hair care.",
  },
  {
    q: "Can I order shampoo in bulk from a manufacturer in Delhi NCR?",
    a: "Yes, businesses can enquire about bulk orders from manufacturers. Contact Dermaplex to confirm available quantities, minimum order requirements and pricing.",
  },
  {
    q: "What other hair care products can I get besides shampoo?",
    a: "You can explore hair masks, hair spa products, hair serums and professional hair treatments. Dermaplex offers products across all these categories.",
  },
  {
    q: "What packaging options are available for private label hair care products?",
    a: "Packaging options may include pump bottles, spray bottles and jars, depending on the product category. Dermaplex offers different packaging formats for its private label range.",
  },
  {
    q: "How can I contact Dermaplex Professional for shampoo manufacturing?",
    a: "You can contact Dermaplex Professional at +91-9999840060 or email dermaarganprofessional@gmail.com. You can also visit its office at L-11, Rohtak Road, Udyog Nagar Industrial Area, New Delhi – 110041.",
  },
];

// Schema markup as supplied for this post.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.dermaplexprofessional.in/#organization",
      name: "Dermaplex Professional",
      url: "https://www.dermaplexprofessional.in/",
      email: "dermaarganprofessional@gmail.com",
      telephone: "+91-9999840060",
      address: {
        "@type": "PostalAddress",
        streetAddress: "L-11, Rohtak Road, Udyog Nagar Industrial Area, Near Udyog Nagar Metro Station",
        addressLocality: "New Delhi",
        postalCode: "110041",
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
      areaServed: { "@type": "Place", name: "Delhi NCR, India" },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.dermaplexprofessional.in/#website",
      url: "https://www.dermaplexprofessional.in/",
      name: "Dermaplex Professional",
      publisher: { "@id": "https://www.dermaplexprofessional.in/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BlogPosting",
      "@id": "urn:dermaplex:blogposting:shampoo-manufacturer-in-delhi",
      headline: "Shampoo Manufacturer in Delhi – Dermaplex Professional",
      description:
        "Looking for a shampoo manufacturer in Delhi? Explore professional hair care products and private label manufacturing solutions from Dermaplex Professional.",
      author: { "@id": "https://www.dermaplexprofessional.in/#organization" },
      publisher: { "@id": "https://www.dermaplexprofessional.in/#organization" },
      isPartOf: { "@id": "https://www.dermaplexprofessional.in/#website" },
      inLanguage: "en-IN",
      articleSection: [
        "Shampoo Manufacturing",
        "Private Label Hair Care Products",
        "Professional Hair Care",
        "Hair Care Manufacturing in Delhi NCR",
      ],
      keywords: [
        "Shampoo manufacturer in Delhi",
        "Shampoo manufacturer in Delhi NCR",
        "Private label shampoo manufacturer in Delhi",
        "Professional hair care products",
        "Hair care manufacturer in Delhi",
        "Keratin shampoo",
        "Biotin shampoo",
        "Moisturizing shampoo",
        "Nano plastia shampoo",
        "Private label hair care products",
      ],
      about: [
        { "@type": "Thing", name: "Shampoo Manufacturing" },
        { "@type": "Thing", name: "Private Label Hair Care Manufacturing" },
        { "@type": "Thing", name: "Professional Hair Care Products" },
      ],
      mentions: [
        { "@type": "Brand", name: "Dermaplex" },
        { "@type": "Brand", name: "Derma Argan" },
        ...[
          "Keratin Shampoo",
          "Moisturizing Shampoo",
          "Biotin Shampoo",
          "Nano Plastia Shampoo",
          "Keratin Shampoo 300g",
          "Biotin Hair Mask",
          "Keratin & Botox Hair Mask",
          "Korean Hair Spa",
          "Botox Hair Spa",
          "Onion Hair Spa",
          "Moroccan Argan Oil Hair Spa",
          "Keratin Hair Serum",
          "Argan Hair Serum",
          "Botox Treatment",
          "Nano Plastia Treatment",
        ].map((name) => ({ "@type": "Product", name })),
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "urn:dermaplex:faq:shampoo-manufacturer-in-delhi",
      name: "Frequently Asked Questions About Shampoo Manufacturers in Delhi",
      inLanguage: "en-IN",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const productRanges = [
  {
    title: "1. Shampoo Range",
    items: ["Keratin Shampoo", "Moisturizing Shampoo", "Biotin Shampoo", "Nano Plastia Shampoo", "Keratin Shampoo 300g"],
    text: "These shampoo options help businesses develop a product range for customers looking for professional cleansing and hair care solutions.",
  },
  {
    title: "2. Hair Mask Range",
    items: ["Biotin Hair Mask", "Keratin & Botox Hair Mask"],
    text: "Hair masks are an important part of professional hair care routines. They are commonly included in product collections designed for additional conditioning and hair nourishment.",
  },
  {
    title: "3. Hair Spa Range",
    items: ["Korean Hair Spa", "Botox Hair Spa", "Onion Hair Spa", "Moroccan Argan Oil Hair Spa"],
    text: "Hair spa products are suitable for professional salon services and customers who prefer intensive hair care routines.",
  },
  {
    title: "4. Hair Serum Range",
    items: ["Keratin Hair Serum", "Argan Hair Serum"],
    text: "Hair serums are used as part of hair care routines to improve manageability, smoothness and the overall appearance of hair.",
  },
  {
    title: "5. Hair Treatment Range",
    items: ["Botox Treatment", "Nano Plastia Treatment", "Keratin Hair Mask"],
    text: "These products expand the professional hair care portfolio for salons and businesses looking to offer multiple hair treatment options.",
  },
];

const link = "font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand";

// Renders [label, text] pairs as "Label – text" / "Label: text" list items with a bold label.
function LabelList({ items, sep = ":" }) {
  return (
    <ul>
      {items.map(([label, text]) => (
        <li key={label}>
          <strong>{label}</strong>
          {sep === ":" ? ": " : " – "}
          {text}
        </li>
      ))}
    </ul>
  );
}

// Typography for the article body, scoped with child selectors so the content stays plain JSX.
const prose =
  "text-[1.05rem] leading-[1.8] text-ink/85 [&_h2]:mt-14 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-forest sm:[&_h2]:text-4xl [&_h3]:mt-9 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:text-forest [&_p]:mt-5 [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6 [&_li]:marker:text-rose [&_strong]:font-semibold [&_strong]:text-forest";

export default function BlogPost() {
  const date = new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main>
        <section className="bg-[radial-gradient(ellipse_at_80%_20%,#ffffff,#e8efe3_70%)]">
          <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <span className="text-rose">/</span>
              <Link href="/blog" className="hover:text-brand">
                Blog
              </Link>
              <span className="text-rose">/</span>
              <span className="font-medium text-forest">{post.category}</span>
            </nav>
            <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.1] text-forest sm:text-5xl lg:text-[3.4rem]">
              {post.heading}
            </h1>
            <p className="mt-5 text-sm text-muted">
              <time dateTime={post.date}>{date}</time> · {SITE_NAME}
            </p>
          </div>
        </section>

        <article className="mx-auto w-full max-w-5xl px-4 pb-20 sm:px-6">
          <div className="relative -mt-2 aspect-video overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-30px_rgba(31,61,44,0.45)] sm:mt-10">
            <Image src={post.image} alt={post.heading} fill priority sizes="(min-width:1024px) 1024px, 100vw" className="object-cover" />
          </div>

          <div className={`mt-10 ${prose}`}>
            <p>
              Delhi has become an important destination for beauty, personal care, and hair care manufacturing. With
              growing demand for professional hair care products, salons, retailers, and beauty brands are looking for
              reliable manufacturers that can deliver quality formulations and flexible manufacturing solutions. Choosing
              the right{" "}
              <Link href="/products/hair" className={link}>
                <strong className="text-brand!">Shampoo manufacturer in Delhi</strong>
              </Link>{" "}
              can help businesses build their own hair care range
              and serve customers with products designed for different hair care needs.
            </p>
            <p>
              <strong>Dermaplex Professional</strong> is a hair, skin and personal care brand offering professional-quality
              formulations under the Dermaplex and Derma Argan collections. Its hair care range includes keratin shampoo,
              moisturizing shampoo, biotin shampoo and nano plastia shampoo, along with hair masks, hair spa products,
              serums and professional hair treatments.
            </p>
            <p>
              For businesses planning to launch their own hair care brand, Dermaplex also provides{" "}
              <Link href="/private-label" className={link}>
                private label manufacturing solutions
              </Link>
              . From selecting products and packaging to branding and order dispatch, the company supports businesses
              looking to enter or expand in the professional hair care market.
            </p>

            <h2>Why Choose a Shampoo Manufacturer in Delhi?</h2>
            <p>
              Delhi offers a strong business environment for cosmetic and personal care brands. Working with an experienced
              manufacturing partner can make product sourcing, packaging and brand development more convenient.
            </p>
            <p>Here are some important reasons to consider a Delhi-based manufacturer:</p>
            <LabelList
              sep="–"
              items={[
                ["Convenient Business Connectivity", "Delhi NCR provides access to packaging suppliers, distributors, retailers and major business markets."],
                ["Professional Hair Care Products", "Businesses can explore different shampoo formulations designed for professional and regular hair care requirements."],
                ["Private Label Opportunities", "Brands can source products without establishing their own manufacturing infrastructure."],
                ["Flexible Packaging Options", "Different bottle and container formats help businesses develop suitable product presentations."],
                ["Business Growth Support", "Working with a manufacturing partner allows businesses to focus more on branding, marketing and distribution."],
              ]}
            />

            <h2>Hair Care Manufacturing and Private Label Services by Dermaplex</h2>
            <p>
              Dermaplex Professional offers private label solutions for businesses interested in selling professional hair
              care products under their own brand name.
            </p>
            <h3>Private Label Shampoo Manufacturer in Delhi</h3>
            <p>
              Private label manufacturing allows businesses to source ready-made formulations and sell them using their own
              brand identity. Dermaplex provides shampoo products without labels, allowing customers to add their own
              branding and product presentation.
            </p>
            <p>
              This approach can be useful for salon owners, beauty entrepreneurs, distributors and businesses planning to
              launch a hair care collection without setting up a manufacturing facility.
            </p>
            <h3>Professional Hair Care Product Manufacturing</h3>
            <p>
              Hair care is more than shampoo alone. Customers often look for complete solutions that include cleansing,
              conditioning, nourishment and hair treatments.
            </p>
            <p>
              Dermaplex offers multiple professional hair care categories, helping businesses explore a wider product
              portfolio instead of limiting their brand to a single product type.
            </p>
            <h3>Packaging and Branding Support</h3>
            <p>
              Product packaging plays an important role in brand presentation. Dermaplex offers different packaging formats,
              including pump bottles, mist spray bottles and jars for suitable hair care products.
            </p>
            <p>Products are supplied without labels so businesses can add their own brand name and label design.</p>
            <h3>Production and Order Dispatch</h3>
            <p>
              The private label process starts with understanding the required products, quantities and target customers.
              Customers can then select suitable formulations and packaging before adding their branding.
            </p>
            <p>After order preparation, products are manufactured, quality-checked, packed and prepared for dispatch.</p>

            <h2>Types of Hair Care Products Offered by Dermaplex</h2>
            <p>
              Dermaplex Professional offers 16 hair care products across five categories. These products address different
              professional hair care and maintenance requirements.
            </p>
            {productRanges.map((r) => (
              <div key={r.title}>
                <h3>{r.title}</h3>
                <ul>
                  {r.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p>{r.text}</p>
              </div>
            ))}
            <p>
              Explore the complete range:{" "}
              <Link href="/products/hair" className={link}>
                https://www.dermaplexprofessional.in/products/hair/
              </Link>
            </p>

            <h2>Complete Private Label Manufacturing Solutions</h2>
            <p>
              Choosing the right manufacturing partner involves more than selecting a shampoo. Businesses also need suitable
              formulations, packaging and a clear process for preparing products under their own brand.
            </p>
            <p>Dermaplex provides support through the following stages:</p>
            <h3>Product Selection</h3>
            <p>
              Businesses can discuss their requirements and choose from available hair care products, including shampoos,
              hair masks, hair spa products, serums and treatments.
            </p>
            <h3>Formulation Selection</h3>
            <p>
              Customers can select from the available salon-grade formulations according to their product requirements and
              target audience.
            </p>
            <h3>Packaging Selection</h3>
            <p>Different packaging options are available for different product categories. These include:</p>
            <ul>
              <li>Lotion pump bottles for shampoos and conditioners</li>
              <li>Mist spray bottles for hair sprays</li>
              <li>Screw-lid jars for hair masks, hair spa products and treatments</li>
            </ul>
            <h3>Branding and Labelling</h3>
            <p>
              Dermaplex supplies selected products without labels, allowing businesses to add their own brand name and label
              design. This helps companies maintain a consistent identity across their product collections.
            </p>
            <h3>Quality Checks and Dispatch</h3>
            <p>
              After production, products go through quality checks and packaging before dispatch. This gives businesses a
              defined process for sourcing products under their own brand.
            </p>

            <h2>Benefits of Partnering with a Shampoo Manufacturer in Delhi NCR</h2>
            <p>Working with a suitable manufacturing partner can provide several business advantages.</p>
            <LabelList
              items={[
                ["Lower Infrastructure Requirements", "Businesses can source finished products without investing in their own manufacturing facility."],
                ["Faster Brand Development", "Existing product formulations can help businesses plan their product launch."],
                ["Wider Product Selection", "Shampoos, masks, spa products, serums and treatments allow brands to create a broader collection."],
                ["Brand Identity", "Unlabelled products provide an opportunity to introduce products under your own brand name."],
                ["Flexible Packaging", "Different container formats help businesses select suitable product presentations."],
                ["Professional Product Range", "Salon-oriented formulations can help businesses target professional and retail hair care markets."],
              ]}
            />

            <h2>How to Choose the Right Shampoo Manufacturer in Delhi NCR?</h2>
            <p>Before selecting a manufacturing partner, businesses should evaluate a few important factors.</p>
            <LabelList
              items={[
                ["Product Range", "Check whether the manufacturer offers the shampoo types and complementary hair care products you need."],
                ["Manufacturing Capabilities", "Understand whether the company provides private label, product preparation, packaging and dispatch support."],
                ["Formulation Information", "Ask for available product details, ingredients and suitability information."],
                ["Packaging Options", "Check whether the available bottles and containers match your brand requirements."],
                ["Minimum Order Quantity", "Confirm the MOQ, order quantities and pricing before placing an order."],
                ["Quality Documentation", "Ask for applicable manufacturing licences, product testing details and regulatory documentation."],
                ["Communication and Support", "Choose a company that clearly explains the product selection, packaging and order process."],
              ]}
            />
            <p>Comparing these factors can help businesses make a more informed manufacturing decision.</p>

            <h2>The Future of Shampoo and Hair Care Manufacturing in Delhi NCR</h2>
            <p>
              The hair care market continues to evolve as consumers become more interested in professional products,
              ingredient-focused formulations and complete hair care routines.
            </p>
            <p>
              Products such as keratin shampoo, moisturizing shampoo, biotin shampoo, hair masks and hair serums are becoming
              important categories for businesses targeting different customer requirements.
            </p>
            <p>
              Private label manufacturing also provides opportunities for new beauty entrepreneurs and established businesses
              to introduce their own product collections. With suitable product selection, packaging and branding,
              businesses can develop hair care ranges that match their market positioning.
            </p>

            <h2>Why Consider Dermaplex Professional?</h2>
            <p>
              Dermaplex Professional brings together professional hair care formulations and private label product solutions
              under the Dermaplex and Derma Argan collections.
            </p>
            <p>
              The company offers a range of shampoos, hair masks, hair spa products, serums and treatments. Its private label
              service allows businesses to select available products, choose suitable packaging and add their own brand
              identity.
            </p>
            <p>
              Whether you are a salon owner, beauty entrepreneur, distributor or an established personal care business,
              Dermaplex can help you explore professional hair care products for your business requirements.
            </p>

            <h2>Conclusion</h2>
            <p>
              Finding the right <strong>Shampoo manufacturer in Delhi</strong> is an important step for businesses planning
              to develop their own hair care product range. From shampoo selection and complementary hair care products to
              packaging and private label support, the right manufacturing partner can simplify the process of building a
              beauty brand.
            </p>
            <p>
              Dermaplex Professional offers professional hair care collections, including keratin shampoo, moisturizing
              shampoo, biotin shampoo, nano plastia shampoo, hair masks, hair spa products, serums and treatments.
            </p>
            <p>
              If you are searching for a <strong>Shampoo manufacturer in Delhi NCR</strong> for private label hair care
              products, connect with Dermaplex Professional to discuss your product requirements, packaging preferences and
              business needs.
            </p>

            <div className="mt-12 rounded-[2rem] bg-forest p-7 text-white sm:p-10 [&_h3]:mt-0 [&_h3]:text-white! [&_strong]:text-[#e8c08f]!">
              <h3>Contact Dermaplex Professional</h3>
              <ul className="text-white/90 marker:text-[#e8c08f]">
                <li>
                  <strong>Phone:</strong> +91-9999840060
                </li>
                <li>
                  <strong>Email:</strong> dermaarganprofessional@gmail.com
                </li>
                <li>
                  <strong>Address:</strong> L-11, Rohtak Road, Udyog Nagar Industrial Area, Near Udyog Nagar Metro Station,
                  New Delhi – 110041
                </li>
                <li>
                  <strong>Website:</strong>{" "}
                  <Link href="/" className="font-medium text-white underline underline-offset-4 hover:text-[#e8c08f]">
                    https://www.dermaplexprofessional.in/
                  </Link>
                </li>
              </ul>
            </div>

            <h2>Frequently Asked Questions</h2>
            <div className="mt-6 divide-y divide-forest/10 rounded-[2rem] border border-forest/10 bg-white/70">
              {faqs.map((f, i) => (
                <div key={f.q} className="px-6 py-6 sm:px-8 [&_h3]:mt-0 [&_h3]:text-xl [&_p]:mt-2">
                  <h3>
                    {i + 1}. {f.q}
                  </h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
