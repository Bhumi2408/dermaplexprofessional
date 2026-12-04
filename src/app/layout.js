import { DM_Serif_Display, Allura, Jost } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import EnquiryPopup from "@/components/EnquiryPopup";
import { SITE_URL, JsonLd, organizationSchema } from "@/lib/seo";

const serif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

const script = Allura({
  variable: "--font-allura",
  weight: "400",
  subsets: ["latin"],
});

const sans = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata = {
  // Lets every page give a relative canonical ("/about/") that resolves to the live domain.
  metadataBase: new URL(SITE_URL),
  title: "Dermaplex Professional | Salon-Grade Skin & Hair Care, Delhi",
  description:
    "Explore salon-grade face washes, facial kits, keratin shampoos, hair spa & waxes by Dermaplex Professional, Delhi. Salon packs, bulk orders & private label.",
    icons:{
      icon:"/logo.jpg"
    },
  // Google Search Console ownership: renders <meta name="google-site-verification" ...>.
  verification: {
    google: "aIif-r6P2EXnH0_2owsi9nuVD9WTKaerODqrILWQwEs",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${script.variable} ${sans.variable} antialiased`}
    >
      <body className="min-h-full">
        <JsonLd data={organizationSchema} />
        {children}
        <WhatsAppWidget />
        <EnquiryPopup />
      </body>
    </html>
  );
}
