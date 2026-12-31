import type { Metadata } from "next";
import Story from "@/components/site/Story";

const title = "Skinecht Studio: a skincare studio website | Jehan Zaib";
const description = "A calm, elegant website for a premium skincare studio, with a page for each treatment and easy booking.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true }, // client names stay out of Google
  alternates: { canonical: "/work/skinechtstudio" },
  openGraph: { title, description, url: "/work/skinechtstudio", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Story slug="skinechtstudio" />;
}
