import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MotionProvider } from "@/components/MotionProvider";
import { SeasonalProvider } from "@/components/seasonal/SeasonalProvider";
import { SeasonalBanner } from "@/components/seasonal/SeasonalBanner";
import { SeasonalDecorations } from "@/components/seasonal/SeasonalDecorations";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://juicemaster.lk"),
  title: {
    default:
      "Juice Master LK | Fresh Juices, Milkshakes & Delicious Food in Wellawatta",
    template: "%s | Juice Master LK",
  },
  description:
    "Discover fresh juices, milkshakes, breakfast, noodles, desserts and more at Juice Master, Wellawatta, Colombo. Dine-in, takeaway or order through Uber Eats and PickMe.",
  keywords: [
    "Juice Master LK",
    "Juice bar Wellawatta",
    "Fresh juices Colombo",
    "Milkshakes Wellawatta",
    "Noodles Master Colombo",
    "Chicken Fried Rice Wellawatta",
    "Falooda Colombo",
    "juicemaster.lk",
  ],
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "https://juicemaster.lk",
    siteName: "Juice Master LK",
    title:
      "Juice Master LK | Fresh Juices, Milkshakes & Delicious Food in Wellawatta",
    description:
      "Discover fresh juices, milkshakes, breakfast, noodles, desserts and more at Juice Master, Wellawatta, Colombo. Dine-in, takeaway or order through Uber Eats and PickMe.",
    images: [
      {
        url: "/images/hero-main.jpg",
        width: 1200,
        height: 675,
        alt: "Freshly pressed tropical juices at Juice Master LK in Wellawatta, Colombo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Juice Master LK | Fresh Juices, Milkshakes & Delicious Food in Wellawatta",
    description:
      "Fresh juices, milkshakes, breakfast, cheesy noodles, desserts and more in Wellawatta, Colombo. Open daily 7:00 AM – 11:00 PM.",
    images: ["/images/hero-main.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BRAND.name,
    url: "https://juicemaster.lk",
    telephone: "+94711228796",
    servesCuisine: [
      "Fresh Juices",
      "Milkshakes",
      "Breakfast",
      "Sri Lankan Short Eats",
      "Noodles",
      "Fried Rice",
      "Desserts",
    ],
    priceRange: "LKR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "57B, W.A Silva Mawatha, Wellawatta",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "23:00",
      },
    ],
    sameAs: [
      BRAND.social.instagram,
      BRAND.social.tiktok,
      BRAND.social.facebook,
      BRAND.ordering.uberEats,
    ],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#202020]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SeasonalProvider>
          <SeasonalBanner />
          <SeasonalDecorations />
          <MotionProvider>
            <Navbar />
            <main className="relative z-[1] flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </MotionProvider>
        </SeasonalProvider>
      </body>
    </html>
  );
}
