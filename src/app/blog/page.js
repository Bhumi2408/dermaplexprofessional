import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight } from "@/components/Icons";
import { posts, postPath } from "@/lib/blog";

export const metadata = {
  title: "Blog | Dermaplex Professional",
  description: "Guides on skin care, hair care and launching your own beauty brand from Dermaplex Professional, New Delhi.",
  alternates: { canonical: "/blog/" },
};

const wide = "mx-auto w-full max-w-[1760px] px-4 sm:px-8 lg:px-12";

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Header />
      <main>
        <section className="bg-[radial-gradient(ellipse_at_80%_20%,#ffffff,#e8efe3_70%)]">
          <div className={`${wide} py-14 lg:py-20`}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <span className="text-rose">/</span>
              <span className="font-medium text-forest">Blog</span>
            </nav>
            <p className="eyebrow mt-6">Insights &amp; guides</p>
            <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] text-forest sm:text-6xl">
              Our <span className="script">Blog</span>
            </h1>
          </div>
        </section>

        <section className={`${wide} py-14 lg:py-20`}>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => (
              <Link
                key={p.slug}
                href={postPath(p.slug)}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-[0_14px_40px_-26px_rgba(80,60,30,0.5)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.heading}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-rose">
                    {p.category} ·{" "}
                    <time dateTime={p.date}>
                      {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </time>
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-snug text-forest transition-colors group-hover:text-brand">
                    {p.heading}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-forest">
                    Read More <ArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
