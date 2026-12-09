import { Metadata } from "next";

const siteUrl = "https://esa-dekut.vercel.app";
const galaOgImage = `${siteUrl}/images/events/masquerade-dinner-2026.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Masquerade Dinner Sold Out | DESA",
  description:
    "The DESA Masquerade Dinner is sold out. Join us 4 December 2026, 6:00 PM till late at Mpeta House, Nyeri. Structures That Stand, Standards That Endure.",
  alternates: {
    canonical: "/gala",
  },
  keywords: [
    "DESA Gala",
    "DESA Masquerade Dinner Sold Out",
    "DeKUT Engineering Gala",
    "Engineering Gala Registration",
    "Dedan Kimathi University of Technology",
    "Slits and Suits Gala",
    "Masquerade Dinner 2026",
    "Mpeta House Nyeri",
    "Engineering Awards Dinner",
  ],
  openGraph: {
    title: "DESA Masquerade Dinner 2026 | Sold Out",
    description:
      "The DESA Masquerade Dinner is sold out. 4 December 2026 at Mpeta House, Nyeri.",
    url: `${siteUrl}/gala`,
    siteName: "DESA - Dedan Kimathi University Engineering Students Association",
    type: "website",
    locale: "en_KE",
    images: [
      {
        url: galaOgImage,
        width: 768,
        height: 960,
        alt: "DESA Annual Engineering Gala 2026 - Masquerade Dinner",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DESA Masquerade Dinner 2026 | Sold Out",
    description:
      "The DESA Masquerade Dinner is sold out. 4 December 2026 at Mpeta House, Nyeri.",
    images: [galaOgImage],
    creator: "@desa_dekut",
  },
};

export default function GalaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
