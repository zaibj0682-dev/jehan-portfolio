import type { Metadata } from "next";
import Story from "@/components/site/Story";

const title = "FashionablyFab: a website for a writer | Jehan Zaib";
const description = "How a five-page website for lifestyle writer Natasha Carroll was designed and built on a fixed $1,500 budget.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true }, // client names stay out of Google
  alternates: { canonical: "/work/fashionablyfab" },
  openGraph: { title, description, url: "/work/fashionablyfab" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Story slug="fashionablyfab" />;
}
