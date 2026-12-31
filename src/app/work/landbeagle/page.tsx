import type { Metadata } from "next";
import Story from "@/components/site/Story";

const title = "Land Beagle: a land marketplace | Jehan Zaib";
const description = "A land marketplace with search, seller approval, messaging and one control panel for the owner.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true }, // client names stay out of Google
  alternates: { canonical: "/work/landbeagle" },
  openGraph: { title, description, url: "/work/landbeagle" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Story slug="landbeagle" />;
}
