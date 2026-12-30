import type { Metadata } from "next";

export function meta(path: string, title: string, description: string): Metadata {
  const full = `${title} | Jehan Zaib`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
