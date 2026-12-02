import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { findPost, postPath } from "@/lib/blog";
import { JsonLd, faqSchema, absUrl, SITE_NAME } from "@/lib/seo";

const post = findPost("3rd-party-skin-care-products-manufacturer");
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

// Shown on the page and used for the FAQPage schema, so both carry the same text.
const faqs = [
  {
    q: "What is a 3rd party skin care products manufacturer?",
    a: "A 3rd party skin care products manufacturer makes skin care products for other brands. The brand owner sells the products under their own name, while the manufacturer handles formulas, production, quality checks and packing.",
  },
  {
    q: "Who is a good 3rd party skin care products manufacturer in Delhi?",
    a: "Dermaplex Professional is a 3rd party skin care products manufacturer in Delhi, located at Udyog Nagar Industrial Area, Rohtak Road. It makes salon-grade face washes, sunscreens, serums, face packs, D-Tan products and 21+ facial kits, and supplies them unlabelled for your brand.",
  },
  {
    q: "Is Dermaplex Professional a verified manufacturer?",
    a: "Yes. Dermaplex Professional is a GST-registered manufacturer, wholesaler and service provider based in New Delhi. It is a TrustSEAL verified seller on IndiaMART, where it lists products like keratin shampoo, hair masks, face washes and facial kits.",
  },
  {
    q: "What is the difference between third party manufacturing and private label?",
    a: "In both, you sell products under your own brand. In private label, you choose the manufacturer's ready, tested formula. In third party manufacturing, the formula may be made for your brand. Private label is usually the faster way to launch.",
  },
  {
    q: "Which skin care products can I launch under my own brand?",
    a: "With Dermaplex Professional, you can launch face wash, sunscreen, face serum, massage cream, massage gel, face pack, face scrub, facial bleach, D-Tan pack, D-Tan scrub and facial kits under your brand name.",
  },
  {
    q: "How does the third party skin care manufacturing process work?",
    a: "At Dermaplex Professional, it takes four steps: share your requirement, choose formula and packaging, add your branding, then production and delivery. The team makes, quality-checks and packs your order before dispatch.",
  },
  {
    q: "Do I need my own factory to start a skin care brand?",
    a: "No. A third party manufacturer makes the products for you, so you don't need a factory, machines or a lab. You can focus your budget on branding, marketing and sales.",
  },
  {
    q: "Can I start with a small number of products?",
    a: "Yes. Most new brands start with 2 to 3 hero products, such as a face wash, a face pack and a facial kit, and add more once they see what sells. Contact Dermaplex Professional for order quantity details.",
  },
  {
    q: "What packaging options does Dermaplex Professional offer?",
    a: "Dermaplex Professional offers 8 packaging options: gel pump bottle, serum pump bottle, lotion pump bottle, mist spray bottle, premium matte jar, clear cream jar, wide white jar and screw-lid black jar.",
  },
  {
    q: "Can Dermaplex Professional also make hair care and waxing products for my brand?",
    a: "Yes. Along with skin care, Dermaplex Professional makes hair care products like shampoo, hair mask, hair spa, serum and hair oil, and personal care products like gel wax, liposoluble wax, Brazilian wax and Korean gel wax.",
  },
  {
    q: "How do I contact Dermaplex Professional for third party manufacturing?",
    a: "Call +91-9999840060, email dermaarganprofessional@gmail.com, or fill the enquiry form at dermaplexprofessional.in/contact. You can also visit L-11, Rohtak Road, Udyog Nagar, New Delhi - 110041.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.heading,
  description: post.description,
  image: absUrl(post.image),
  datePublished: post.date,
  dateModified: post.date,
  mainEntityOfPage: absUrl(path),
  author: { "@type": "Organization", name: SITE_NAME, url: absUrl("/") },
  publisher: { "@id": absUrl("/#organization") },
};

const thirdPartyVsPrivate = [
  ["Who owns the brand", "You", "You"],
  ["Formula", "Made by the manufacturer for your brand", "Manufacturer's ready, tested formula"],
  ["Speed to launch", "Depends on the product", "Usually faster, since the formula already exists"],
  ["Best for", "Brands with a clear product plan", "New brands that want to start quickly"],
];

const skinProducts = [
  ["Face Wash", "Daily cleansing, glow and oil control"],
  ["Sunscreen", "Daily sun protection"],
  ["Face Serum", "Targeted care like brightening and hydration"],
  ["Massage Cream", "Salon facials and skin nourishment"],
  ["Massage Gel", "Light, non-greasy facial massage"],
  ["Face Pack", "Glow, cooling and skin refresh"],
  ["Face Scrub", "Removing dead skin and dullness"],
  ["Facial Bleach", "Even-looking skin tone before facials"],
  ["D-Tan Pack", "Tan removal"],
  ["D-Tan Scrub", "Tan removal with gentle exfoliation"],
  ["Facial Kits", "Complete salon or home facial in one box"],
];

const packaging = [
  ["Gel Pump Bottle", "Face wash, exfoliating gel, aloe gel"],
  ["Serum Pump Bottle", "Serums, lotions, sunscreens"],
  ["Lotion Pump Bottle", "Body lotions, shampoos, conditioners"],
  ["Mist Spray Bottle", "Toners, face mists, hair sprays"],
  ["Premium Matte Jar", "Night creams, face packs, scrubs"],
  ["Clear Cream Jar", "Moisturisers, massage creams, gels"],
  ["Wide White Jar", "Massage creams, body butters, wax"],
  ["Screw-Lid Black Jar", "Hair masks, hair spa, treatments"],
];

const link = "font-medium text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand";

function Table({ head, rows }) {
  return (
    <div className="my-8 overflow-x-auto rounded-2xl border border-forest/10 bg-white">
      <table className="w-full min-w-[32rem] text-left text-[0.95rem]">
        <thead className="bg-sage text-forest">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="px-5 py-3.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-forest/10">
          {rows.map((r) => (
            <tr key={r[0]} className="align-top">
              {r.map((c, i) => (
                <td key={i} className={`px-5 py-3.5 ${i === 0 ? "font-medium text-forest" : "text-ink/80"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const wide = "mx-auto w-full max-w-[1760px] px-4 sm:px-8 lg:px-12";

// Typography for the article body, scoped with child selectors so the content stays plain JSX.
const prose =
  "text-[1.05rem] leading-[1.8] text-ink/85 [&_h2]:mt-14 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-forest sm:[&_h2]:text-4xl [&_h3]:mt-9 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:text-forest [&_p]:mt-5 [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6 [&_li]:marker:text-rose [&_strong]:font-semibold [&_strong]:text-forest";

export default function BlogPost() {
  const date = new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <Header />
      <main>
        <section className="bg-[radial-gradient(ellipse_at_80%_20%,#ffffff,#e8efe3_70%)]">
          <div className={`${wide} py-14 lg:py-20`}>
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
            <h1 className="mt-6 max-w-4xl font-serif text-[2.2rem] leading-[1.1] text-forest sm:text-5xl lg:text-[3.4rem]">
              {post.heading}
            </h1>
            <p className="mt-5 text-sm text-muted">
              <time dateTime={post.date}>{date}</time> · {SITE_NAME}
            </p>
          </div>
        </section>

        <article className="mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6">
          <div className="relative -mt-2 aspect-video overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-30px_rgba(31,61,44,0.45)] sm:mt-10">
            <Image src={post.image} alt={post.heading} fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
          </div>

          <div className={`mt-10 ${prose}`}>
            <p>
              Want to start your own skin care brand but don&apos;t have a factory? You don&apos;t need one. A{" "}
              <Link href={path} className={link}>
                <strong>3rd party skin care products manufacturer</strong>
              </Link>{" "}
              makes the products for you, and you sell them under your own brand name.
            </p>
            <p>
              This is how most new beauty brands in India start today. You focus on your brand, your customers and your
              sales. The manufacturer takes care of formulas, filling and packing.
            </p>
            <p>
              <strong>Dermaplex Professional</strong> is a skin, hair and personal care manufacturer based in New Delhi. We
              sell our own salon-grade products, and we also make the same products for other brands. Through our{" "}
              <Link href="/private-label" className={link}>
                private label service
              </Link>
              , we make salon-grade skin care products and supply them unlabelled, so you can add your own brand.
            </p>
            <p>In this guide, you will learn:</p>
            <ul>
              <li>What third party skin care manufacturing means</li>
              <li>Why working with a 3rd party skin care products manufacturer in Delhi makes sense</li>
              <li>Which products you can launch</li>
              <li>How the process works, step by step</li>
              <li>How to pick the right manufacturing partner</li>
            </ul>

            <h2>What Is a 3rd Party Skin Care Products Manufacturer?</h2>
            <p>
              A 3rd party skin care products manufacturer is a company that makes skin care products for other brands. You
              own the brand. The manufacturer makes the product.
            </p>
            <p>
              Here is a simple example. You want to sell a Vitamin C face wash under the name &quot;Your Brand&quot;.
              Instead of building a factory, you work with a manufacturer. They make the face wash, fill it in bottles and
              send it to you. You add the &quot;Your Brand&quot; label and sell it.
            </p>

            <h3>Third party vs private label: what&apos;s the difference?</h3>
            <p>People often use these two terms for the same thing. There is a small difference:</p>
            <Table head={["", "Third party manufacturing", "Private label"]} rows={thirdPartyVsPrivate} />
            <p>
              At Dermaplex Professional, you choose from our tested salon-grade formulas and packaging. We make and pack the
              products, and you put your brand on them. This gives new brands a quicker and simpler way to launch.
            </p>

            <h2>Why Work With a 3rd Party Skin Care Products Manufacturer in Delhi?</h2>
            <p>
              Starting with a third party manufacturer saves you money, time and effort. Choosing one in Delhi adds a few
              more benefits.
            </p>
            <h3>1. No factory, no big investment</h3>
            <p>
              Setting up your own unit means buying machines, hiring chemists and getting licences. With a third party
              manufacturer, you skip all of this and spend your money on branding and marketing instead.
            </p>
            <h3>2. Launch faster</h3>
            <p>
              Ready, tested formulas mean you don&apos;t have to start from zero. You can pick a product, choose packaging
              and move to production quickly.
            </p>
            <h3>3. Salon-grade quality from day one</h3>
            <p>
              An experienced manufacturer already knows what works for Indian skin and Indian salons. You get the benefit of
              that experience without the trial and error.
            </p>
            <h3>4. Easy to visit and talk face to face</h3>
            <p>
              When your manufacturer is in Delhi, you can visit, see samples and discuss your order in person. Dermaplex
              Professional is at Udyog Nagar Industrial Area on Rohtak Road, near Udyog Nagar Metro Station.
            </p>
            <h3>5. Quick reach across North India</h3>
            <p>
              Delhi is well connected by road, rail and air. That makes it easier to get stock to your customers in Delhi
              NCR, Punjab, Haryana, UP, Rajasthan and beyond.
            </p>
            <h3>6. Grow your range easily</h3>
            <p>
              Start with two or three products. Add more later from the same partner, so your whole range has the same
              quality and feel.
            </p>

            <h2>Skin Care Products You Can Launch With Dermaplex Professional</h2>
            <p>
              Dermaplex Professional can make 11 types of skin care products for your brand. Pick one to start or build a
              full range.
            </p>
            <Table head={["Product", "Good for"]} rows={skinProducts} />

            <h3>Facial kits: a strong place to start</h3>
            <p>
              Facial kits sell well in salons and online. Dermaplex Professional offers{" "}
              <Link href="/products/skin/facial-kits" className={link}>
                21+ facial kit variants
              </Link>
              , including Vitamin C, Gold, Diamond, Red Wine, Bridal Glow, Korean Glass, Rice Water, Blue Tea, Hydra,
              Protein, D-Tan, Anti-Aging, Coffee, Tomato and Ubtan kits.
            </p>
            <p>You can choose from different kit types:</p>
            <ul>
              <li>
                <strong>Premium kits:</strong> 10 steps or 6 steps, 2 uses
              </li>
              <li>
                <strong>Affordable kits:</strong> 6 steps, single use
              </li>
              <li>
                <strong>Salon professional kits:</strong> 4 steps, 1 kg pack for salon use
              </li>
            </ul>

            <h3>Want to add more than skin care?</h3>
            <p>
              Many brands grow into full beauty ranges. Along with skin care, Dermaplex Professional also makes{" "}
              <strong>hair care</strong> (shampoo, hair mask, hair spa, serum, oil and treatments) and{" "}
              <strong>personal care</strong> (gel wax, liposoluble wax, Brazilian wax and Korean gel wax). See the full
              list on our{" "}
              <Link href="/private-label" className={link}>
                private label page
              </Link>
              .
            </p>

            <h2>How Third Party Skin Care Manufacturing Works at Dermaplex Professional</h2>
            <p>The process takes just four simple steps, from idea to shelf.</p>
            <ol>
              <li>
                <strong>Share your requirement.</strong> Tell us which products you want, how many units you need and who
                your customers are.
              </li>
              <li>
                <strong>Choose formula and packaging.</strong> Pick from our tested salon-grade formulas and our packaging
                options.
              </li>
              <li>
                <strong>Add your branding.</strong> We supply the products unlabelled, so you can put your own label and
                design on them.
              </li>
              <li>
                <strong>Production and delivery.</strong> We manufacture, quality-check and pack your order, then dispatch
                it to you.
              </li>
            </ol>

            <h3>Packaging options</h3>
            <p>
              Good packaging helps your product stand out on the shelf. Dermaplex Professional offers 8 packaging options:
            </p>
            <Table head={["Packaging", "Best for"]} rows={packaging} />

            <h2>How to Choose the Right 3rd Party Skin Care Products Manufacturer</h2>
            <p>
              Your manufacturer decides the quality your customers feel. Ask these questions before you sign up with
              anyone:
            </p>
            <ul>
              <li>
                <strong>Product range:</strong> Can they make all the products you plan to sell now and later?
              </li>
              <li>
                <strong>Formula quality:</strong> Are the formulas tested and already used by salons or real customers?
              </li>
              <li>
                <strong>Samples:</strong> Will they share samples so you can test texture, smell and results?
              </li>
              <li>
                <strong>Licences and compliance:</strong> Do they hold the cosmetic manufacturing licence needed in India?
                Ask to see it.
              </li>
              <li>
                <strong>Minimum order quantity (MOQ):</strong> How many units do you need to order at the start?
              </li>
              <li>
                <strong>Packaging choices:</strong> Do they offer bottles and jars that suit your product and price point?
              </li>
              <li>
                <strong>Quality checks:</strong> Is every batch checked before dispatch?
              </li>
              <li>
                <strong>Timelines:</strong> How long does production and delivery take?
              </li>
              <li>
                <strong>Support:</strong> Will they guide you on product choice, packaging and launch?
              </li>
              <li>
                <strong>Location:</strong> Can you visit them easily? A Delhi-based partner is simple to reach if you are
                in North India.
              </li>
            </ul>
            <p className="rounded-2xl border-l-4 border-rose bg-blush/60 px-5 py-4">
              <strong>Tip:</strong> Start with 2 to 3 hero products. Test them in the market, then grow your range based on
              what sells.
            </p>

            <h2>Why Choose Dermaplex Professional as Your 3rd Party Skin Care Products Manufacturer in Delhi?</h2>
            <p>
              Dermaplex Professional is a manufacturer, wholesaler and service provider of hair shampoo, hair masks, facial
              kits and more. We are a GST-registered, TrustSEAL verified seller on IndiaMART, and we make 60+ products for
              salons and home users under our own brands. When you work with us, you get the same experience for your
              brand.
            </p>
            <ul>
              <li>
                <strong>Salon-grade formulas:</strong> The same formulas we use in our own professional ranges.
              </li>
              <li>
                <strong>Your brand, your name:</strong> Products come unlabelled, so customers only see your brand.
              </li>
              <li>
                <strong>Wide range in one place:</strong> 11 skin care product types, 21+ facial kits, plus hair care and
                waxing products.
              </li>
              <li>
                <strong>Flexible packaging:</strong> 8 options across pump bottles, spray bottles and jars.
              </li>
              <li>
                <strong>End-to-end support:</strong> Help from choosing products to getting them ready for market.
              </li>
              <li>
                <strong>Easy to reach:</strong> Located in New Delhi, close to Udyog Nagar Metro Station.
              </li>
            </ul>

            <div className="mt-12 rounded-[2rem] bg-forest p-7 text-white sm:p-10 [&_h3]:mt-0 [&_h3]:text-white! [&_strong]:text-[#e8c08f]!">
              <h3>Ready to launch your own skin care brand?</h3>
              <p className="text-white/85">Tell us your idea, and our team will guide you on products, packaging and next steps.</p>
              <ul className="text-white/90 marker:text-[#e8c08f]">
                <li>
                  <strong>Phone:</strong> +91-9999840060
                </li>
                <li>
                  <strong>Email:</strong> dermaarganprofessional@gmail.com
                </li>
                <li>
                  <strong>Address:</strong> L-11, Rohtak Road, Udyog Nagar Industrial Area, Near Udyog Nagar Metro Station,
                  New Delhi - 110041
                </li>
              </ul>
              <p className="text-white/85">
                <Link href="/contact" className="font-medium text-white underline underline-offset-4 hover:text-[#e8c08f]">
                  Enquire now
                </Link>{" "}
                or explore our{" "}
                <Link href="/private-label" className="font-medium text-white underline underline-offset-4 hover:text-[#e8c08f]">
                  private label service
                </Link>
                .
              </p>
            </div>

            <h2>Frequently Asked Questions</h2>
            <div className="mt-6 divide-y divide-forest/10 rounded-[2rem] border border-forest/10 bg-white/70">
              {faqs.map((f) => (
                <div key={f.q} className="px-6 py-6 sm:px-8 [&_h3]:mt-0 [&_h3]:text-xl [&_p]:mt-2">
                  <h3>{f.q}</h3>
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
