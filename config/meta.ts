import type { Metadata } from "next";
export const site = "https://amnk11.vercel.app";
export function metadataFor(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: ["/share.jpg"] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/share.jpg"],
    },
  };
}
