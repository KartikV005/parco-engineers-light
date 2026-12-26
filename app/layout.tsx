import type { Metadata } from "next";
import { Alumni_Sans, Inter_Tight } from "next/font/google";

import { SITE } from "@/lib/content";
import "./globals.css";

const alumniSans = Alumni_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-alumni-sans",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "PARCO Engineers (Mumbai) Pvt. Ltd. | Galvanized Steel Manufacturer",
    template: "%s | PARCO Engineers (Mumbai) Pvt. Ltd.",
  },
  description:
    "PARCO Engineers (Mumbai) Pvt. Ltd. delivers hot-dip galvanized steel angles, channels, cable trays, gratings, handrails, earthing systems, and SolSun solar mounting structures across India since 1999.",
  icons: {
    icon: [{ url: "/assets/images/parco-favicon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "PARCO Engineers (Mumbai) Pvt. Ltd. | Engineered Steel. Built to Last.",
    description:
      "Delivering reliable galvanized steel solutions for India's infrastructure, industrial and energy sectors.",
    images: [
      {
        url: "/assets/parco/about-facility.jpg",
        width: 2560,
        height: 1707,
        alt: "PARCO Engineers Manufacturing Facility in Kalamboli, Navi Mumbai",
      },
    ],
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}${SITE.logo}`,
  foundingDate: "1999",
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "401, Skyline Epitome, Kirol Road, Vidyavihar (West)",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400086",
    addressCountry: "IN",
  },
  sameAs: [
    SITE.socials.linkedin,
    SITE.socials.instagram,
    SITE.socials.facebook,
    SITE.socials.youtube,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${alumniSans.variable} ${interTight.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
