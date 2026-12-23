import type { Metadata } from "next";
import { profiles } from "./portfolio";

export const site = "https://www.amnk.tech";
export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site + "/",
  mainEntity: {
    "@type": "Person",
    "@id": site + "/#aman",
    name: "Aman Kumar",
    jobTitle: "Full-Stack Developer",
    url: site + "/",
    sameAs: Object.values(profiles),
    homeLocation: { "@type": "Country", name: "India" },
  },
};

export function metadataFor(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = site + path;
  const image = {
    url: site + "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Aman Kumar — full-stack development for ambitious web products.",
  };
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Aman Kumar",
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
