"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { sendToWeb3Forms, Honeypot, THANK_YOU_PATH } from "@/lib/web3forms";
import { contact } from "@/lib/data";
import { ArrowRight, Close } from "./Icons";

const DELAY_MS = 5000;
// sessionStorage lives as long as the browser tab: once shown, the popup stays away on every
// page of the site until the tab is closed and the site is opened again.
const SEEN_KEY = "dermaplex-enquiry-popup-seen";

const field =
  "w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-forest";

const interests = ["Hair Care", "Skin Care", "Facial Kits", "Personal Care / Waxing", "Private Label", "Bulk / Distributor Order"];

const seen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};
const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
};

export default function EnquiryPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const dialog = useRef(null);

  // Starts once, on the page the visitor lands on; later page changes in the same tab don't restart it.
  useEffect(() => {
    if (seen() || pathname === THANK_YOU_PATH) return;
    const t = setTimeout(() => {
      markSeen();
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("input")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const { ok } = await sendToWeb3Forms(e.currentTarget, { subject: "Enquiry popup: new lead", source: "Enquiry popup" });
    if (ok) {
      setOpen(false);
      router.push(THANK_YOU_PATH);
    } else setStatus("error");
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-deep/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
        className="relative grid max-h-[calc(100vh-2rem)] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-cream shadow-[0_40px_90px_-30px_rgba(0,0,0,0.5)] md:grid-cols-[0.85fr_1fr]"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-forest shadow transition-colors hover:bg-forest hover:text-white"
        >
          <Close className="size-5" />
        </button>

        <div className="relative hidden overflow-hidden bg-sage md:block">
          <Image src="/private-label-mobile-banner.webp" alt="" fill loading="eager" sizes="320px" className="object-cover object-bottom" />
          <div className="absolute inset-x-0 top-0 bg-linear-to-b from-[#f6e8d8] via-[#f6e8d8]/85 to-transparent p-7 pb-16">
            <p className="eyebrow">Dermaplex Professional</p>
            <p className="mt-2 font-serif text-2xl leading-tight text-forest">
              Salon-grade care, <span className="script text-3xl">made for you</span>
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="eyebrow">Quick enquiry</p>
          <h2 id="enquiry-popup-title" className="mt-2 font-serif text-3xl leading-tight text-forest">
            Get in Touch
          </h2>
          <p className="mt-2 text-sm text-muted">Share your details and our team will call you back.</p>

          <form onSubmit={submit} className="mt-5 grid gap-3.5">
            <Honeypot />
            <input name="name" required placeholder="Your name *" aria-label="Your name" className={field} />
            <input
              name="phone"
              type="tel"
              required
              pattern="[0-9+\-\s]{10,15}"
              title="Enter a valid phone number"
              placeholder="Phone number *"
              aria-label="Phone number"
              className={field}
            />
            <input name="email" type="email" placeholder="Email (optional)" aria-label="Email" className={field} />
            <select name="interest" required defaultValue="" aria-label="Interested in" className={`${field} text-ink`}>
              <option value="" disabled>
                Interested in *
              </option>
              {interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
            <textarea name="message" rows={2} placeholder="Message (optional)" aria-label="Message" className={`${field} resize-none`} />
            {status === "error" && (
              <p className="text-sm text-brand" role="alert">
                Could not send. Please try again or call {contact.phone}.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-forest-deep disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Submit Enquiry"} <ArrowRight />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
