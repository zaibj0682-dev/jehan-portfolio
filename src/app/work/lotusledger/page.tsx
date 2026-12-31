import type { Metadata } from "next";
import Story from "@/components/site/Story";

const title = "Lotus Ledger: a website for salon software | Jehan Zaib";
const description = "A custom-coded product website for nail salon software, with words and graphics made from scratch.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true }, // client names stay out of Google
  alternates: { canonical: "/work/lotusledger" },
  openGraph: { title, description, url: "/work/lotusledger" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Story slug="lotusledger" />;
}
