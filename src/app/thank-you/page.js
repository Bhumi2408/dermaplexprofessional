import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Phone, Whatsapp } from "@/components/Icons";
import { contact, whatsappHref } from "@/lib/data";

// Where every Web3Forms enquiry lands after a successful submit. Kept out of search results
// and the sitemap: it only makes sense right after a form is sent.
export const metadata = {
  title: "Thank You | Dermaplex Professional",
  description: "Thank you for contacting Dermaplex Professional. Our team will get back to you shortly.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-sage blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-[#f6e3d8] blur-3xl" />

        <section className="relative mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:py-28">
          <span className="grid size-20 place-items-center rounded-full bg-forest text-white shadow-[0_20px_40px_-18px_rgba(31,61,44,0.7)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-9" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>

          <p className="eyebrow mt-8">Enquiry received</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Thank You <span className="script text-5xl sm:text-6xl">for reaching out!</span>
          </h1>
          <p className="mt-5 max-w-lg text-muted">
            Your message has been sent to the Dermaplex Professional team. We&apos;ll get back to you shortly — usually
            within one working day.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-deep"
            >
              Back to Home <ArrowRight />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-7 py-3.5 text-sm font-medium text-forest transition-colors hover:border-forest"
            >
              Explore Products
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
            <span>Need a faster reply?</span>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2 text-forest hover:text-brand">
              <Phone className="size-4" /> {contact.phone}
            </a>
            <a
              href={whatsappHref("Hi Dermaplex, I just sent an enquiry from your website.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#2f7a4b] hover:text-forest"
            >
              <Whatsapp className="size-4" /> Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
